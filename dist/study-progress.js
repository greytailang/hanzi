const progressUnit=value=>Number.isInteger(value) && value>=0 && value<units.length;
const progressCard=/^(?:\d+-\d+|(?:book|foundation)-\p{Script=Han})$/u;
const progressModules=['characters','pinyin'];
let progressCloud, progressUser, cloudUnavailable=false, progressBusy=false;
let cloudReady=false, cloudTimer, cloudQueue=Promise.resolve(), restoringCloud=false;
const cloudKeys=/^(?:complete|course-done|unit|known-cards|review-cards|writing-\d+)$/;

function studySnapshot(){
 const drafts={};
 units.forEach((_,i)=>{
  const value=read('writing-'+i,'');
  if(typeof value==='string' && value) drafts[i]=value;
 });
 return {version:1,unit:unitIndex,modules:[...complete].filter(k=>progressModules.includes(k)),
  courses:[...courseDone],known:[...knownCards],review:[...reviewCards],drafts};
}

function checkedProgress(data){
 if(!data || data.version!==1 || !progressUnit(data.unit)
  || !Array.isArray(data.modules) || !data.modules.every(k=>progressModules.includes(k))
  || !Array.isArray(data.courses) || !data.courses.every(progressUnit)
  || ![data.known,data.review].every(list=>Array.isArray(list) && list.length<=1000
   && list.every(key=>typeof key==='string' && progressCard.test(key)))
  || !data.drafts || typeof data.drafts!=='object' || Array.isArray(data.drafts)
  || !Object.entries(data.drafts).every(([key,value])=>progressUnit(Number(key))
   && key===String(Number(key)) && typeof value==='string')) throw Error('Invalid progress data');
 return data;
}

function mergeStudyProgress(primary,secondary,keepLocalDrafts){
 const union=(a,b)=>[...new Set([...a,...b])];
 const answered=new Set([...primary.known,...primary.review]);
 return {version:1,unit:primary.unit,modules:union(primary.modules,secondary.modules),
  courses:union(primary.courses,secondary.courses),
  known:union(primary.known,secondary.known.filter(k=>!answered.has(k))),
  review:union(primary.review,secondary.review.filter(k=>!answered.has(k))),
  drafts:keepLocalDrafts?{...primary.drafts,...secondary.drafts}:{...secondary.drafts,...primary.drafts}};
}

function restoreStudyProgress(incoming){
 const current=studySnapshot();
 const next=mergeStudyProgress(checkedProgress(incoming),current,true);
 const updates={unit:next.unit,complete:next.modules,'course-done':next.courses,
  'known-cards':next.known,'review-cards':next.review};
 for(const [key,value] of Object.entries(next.drafts)){
  if(current.drafts[key]!==value) updates['writing-'+key]=value;
 }
 const previous=new Map(Object.keys(updates).map(key=>[key,localStorage.getItem('hanzi-lab-'+key)]));
 const written=[];
 for(const [key,value] of Object.entries(updates)){
  if(!save(key,value)){
   for(const last of written){
    const name='hanzi-lab-'+last;
    if(previous.get(last)===null)localStorage.removeItem(name);
    else localStorage.setItem(name,previous.get(last));
   }
   throw Error('Browser storage unavailable');
  }
  written.push(key);
 }
 for(const [target,values] of [[complete,next.modules],[courseDone,next.courses],[knownCards,next.known],[reviewCards,next.review]]){
  target.clear();values.forEach(value=>target.add(value));
 }
 unitIndex=next.unit;courseStep=0;cardIndex=0;cardBack=false;
 bookPage=0;bookSelected='';openBookSections.clear();
 render();
 return Object.keys(current.drafts).some(key=>incoming.drafts[key] && incoming.drafts[key]!==current.drafts[key]);
}

function hasStudyProgress(data){
 return data.modules.length>0 || data.courses.length>0 || data.known.length>0
  || data.review.length>0 || Object.keys(data.drafts).length>0;
}

function queueCloudSave(){
 if(!cloudReady || !progressUser || restoringCloud)return;
 clearTimeout(cloudTimer);
 cloudTimer=setTimeout(()=>{
  const uid=progressUser.uid;
  cloudQueue=cloudQueue.catch(()=>{}).then(async()=>{
   if(!cloudReady || progressUser?.uid!==uid)return;
   const local=studySnapshot();
   await progressCloud.save(existing=>existing?mergeStudyProgress(local,checkedProgress(existing),true):local);
   progressStatus('Synced with your account.','Sincronizado con tu cuenta.');
  }).catch(()=>progressStatus('Could not sync progress. It remains saved in this browser.','No se pudo sincronizar el progreso. Sigue guardado en este navegador.'));
 },900);
}

const browserSave=save;
save=(key,value)=>{
 const stored=browserSave(key,value);
 if(stored && cloudKeys.test(key))queueCloudSave();
 return stored;
};

async function syncOnSignIn(user){
 cloudReady=false;
 clearTimeout(cloudTimer);
 const local=studySnapshot();
 try{
  const remote=await progressCloud.restore();
  if(progressUser?.uid!==user.uid)return;
  if(remote){
   const cloud=checkedProgress(remote);
   const merged=mergeStudyProgress(cloud,local,true);
   restoringCloud=true;
   try{restoreStudyProgress(merged);}finally{restoringCloud=false;}
  }
  cloudReady=true;
  // Never create an empty cloud document just by signing in.
  if(hasStudyProgress(studySnapshot()))queueCloudSave();
  progressStatus('Progress is synced with your account.','El progreso se sincroniza con tu cuenta.');
 }catch{
  if(progressUser?.uid===user.uid)progressStatus('Cloud progress could not load. This browser still saves your work.','No se pudo cargar el progreso de la nube. Este navegador sigue guardando tu trabajo.');
 }
 updateProgressAccount();
}

function updateStudyProgressLanguage(){
 const button=$('#progress-open');
 button.classList.toggle('account-avatar',!!progressUser);
 button.replaceChildren();
 button.setAttribute('aria-label',t('Account and sync','Cuenta y sincronización'));
 if(!progressUser){button.textContent=t('Sign in / Sync','Acceder / Sincronizar');return;}
 const fallback=document.createElement('span');
 fallback.textContent=(progressUser.displayName||progressUser.email||'?').trim().charAt(0).toUpperCase();
 button.append(fallback);
 if(progressUser.photoURL){
  const photo=document.createElement('img');photo.alt='';photo.referrerPolicy='no-referrer';
  photo.addEventListener('error',()=>photo.remove());photo.src=progressUser.photoURL;button.append(photo);
 }
}
let progressMessage=['Progress is saved on this device.','El progreso se guarda en este dispositivo.'];
function progressStatus(en,es){
 progressMessage=[en,es];
 const status=$('#progress-status');if(status)status.textContent=t(en,es);
}
function accountButton(action,en,es){
 return '<button type="button" class="btn" data-progress="'+action+'"'+(progressBusy?' disabled':'')+'>'+t(en,es)+'</button>';
}
function updateProgressAccount(){
 const box=$('#progress-account');if(!box)return;
 const identity=$('#progress-identity');identity.replaceChildren();
 if(progressUser){
  const name=document.createElement('strong');name.textContent=progressUser.displayName||progressUser.email||t('Your account','Tu cuenta');identity.append(name);
  if(progressUser.email){const email=document.createElement('small');email.textContent=progressUser.email;identity.append(email);}
 }
 if(!firebaseProgressConfig||cloudUnavailable)box.textContent=t('Google sign-in is unavailable. You can keep learning.','El acceso con Google no está disponible. Puedes seguir estudiando.');
 else if(!progressCloud)box.textContent=t('Loading sign-in…','Cargando el acceso…');
 else if(!progressUser)box.innerHTML=accountButton('login','Sign in with Google','Iniciar sesión con Google');
 else box.innerHTML=accountButton('retry',cloudReady?'Sync now':'Retry sync',cloudReady?'Sincronizar ahora':'Reintentar sincronización');
 $('#progress-logout').innerHTML=progressUser?accountButton('logout','Sign out','Cerrar sesión'):'';
 const restore=$('#progress-restore');restore.hidden=!progressUser;
 progressStatus(...progressMessage);
}
function openProgress(){
 const dialog=$('#progress-dialog');
 dialog.innerHTML=`<div class="progress-title-row"><h2 id="progress-title">${t('Account & sync','Cuenta y sincronización')}</h2><form method="dialog"><button class="btn" aria-label="${t('Close','Cerrar')}">×</button></form></div>
 <div id="progress-identity"></div><p id="progress-status" role="status"></p>
 <div id="progress-account"></div>
 <details class="progress-backups"><summary>${t('Backup & restore','Copias y recuperación')}</summary>
 <div class="actions"><button type="button" class="btn" data-progress="export">${t('Export backup','Exportar copia')}</button><button type="button" class="btn" data-progress="import">${t('Import backup','Importar copia')}</button><button type="button" id="progress-restore" class="btn" data-progress="restore">${t('Restore from account','Restaurar de mi cuenta')}</button></div>
 <input id="progress-file" type="file" accept=".json,application/json" hidden></details><div id="progress-logout"></div>`;
 updateProgressAccount();dialog.showModal();
}

function exportProgress(){
 const file=URL.createObjectURL(new Blob([JSON.stringify(studySnapshot(),null,2)],{type:'application/json'}));
 const link=document.createElement('a');
 link.href=file;link.download='mandarin-steps-progress.json';link.click();
 setTimeout(()=>URL.revokeObjectURL(file),1000);
}

async function onProgressClick(event){
 const action=event.target.closest('[data-progress]')?.dataset.progress;
 if(action==='export'){exportProgress();return;}
 if(action==='import'){$('#progress-file').click();return;}
 if(!action || progressBusy || !progressCloud)return;
 progressBusy=true;
 $('#progress-account').querySelectorAll('button').forEach(button=>button.disabled=true);
 try{
  if(action==='login')await progressCloud.login();
  if(action==='retry'){await syncOnSignIn(progressUser);}
  if(action==='logout'){cloudReady=false;clearTimeout(cloudTimer);await progressCloud.logout();}
  if(action==='save'){
   const local=studySnapshot();
   await progressCloud.save(existing=>existing?mergeStudyProgress(local,checkedProgress(existing),true):local);
   progressStatus('Progress saved. Earlier cloud drafts were kept if they differed.','Se guardó el progreso. Se conservaron las versiones anteriores de los borradores en la nube.');
  }
  if(action==='restore'){
   const existing=await progressCloud.restore();
   if(!existing)progressStatus('There is no backup in this account yet.','Todavía no hay una copia en esta cuenta.');
   else if(restoreStudyProgress(existing))progressStatus('Progress restored. This browser kept its drafts where they differed.','Se restauró el progreso. Se conservaron los borradores de este navegador.');
   else progressStatus('Progress restored.','Progreso restaurado.');
  }
 }catch(error){
  if(error.code==='auth/popup-blocked')progressStatus('Allow pop-ups and try again.','Permite las ventanas emergentes y vuelve a intentar.');
  else progressStatus('The account action could not be completed.','No se pudo completar la acción de la cuenta.');
 }finally{progressBusy=false;updateProgressAccount();}
}

function initStudyProgress(){
 $('#progress-open').addEventListener('click',openProgress);
 $('#progress-dialog').addEventListener('click',onProgressClick);
 $('#progress-dialog').addEventListener('change',async event=>{
  if(event.target.id!=='progress-file')return;
  const file=event.target.files[0];
  if(!file)return;
  try{
   if(file.size>4*1024*1024)throw Error('File too large');
   const conflicts=restoreStudyProgress(JSON.parse(await file.text()));
   if(conflicts)progressStatus('Backup imported. This browser kept its drafts where they differed.','Se importó la copia. Se conservaron los borradores de este navegador.');
   else progressStatus('Progress imported.','Progreso importado.');
  }catch{progressStatus('Could not import this progress backup.','No se pudo importar esta copia de progreso.');}
  finally{event.target.value='';}
 });
 if(firebaseProgressConfig)import('./progress-cloud.mjs').then(({connectProgressCloud})=>{
  progressCloud=connectProgressCloud(firebaseProgressConfig);
  progressCloud.watch(user=>{
   if(progressUser?.uid===user?.uid)return;
   progressUser=user;cloudReady=false;clearTimeout(cloudTimer);
   progressStatus(user?'Loading account progress…':'Progress is saved on this device.',user?'Cargando el progreso de la cuenta…':'El progreso se guarda en este dispositivo.');
   updateStudyProgressLanguage();updateProgressAccount();
   if(user)syncOnSignIn(user);
  });
 }).catch(()=>{cloudUnavailable=true;updateProgressAccount();});
}
render();
initStudyProgress();
updateStudyProgressLanguage();
