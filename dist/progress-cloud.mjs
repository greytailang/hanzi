import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.3.0/firebase-app.js';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'https://www.gstatic.com/firebasejs/13.3.0/firebase-auth.js';
import { doc, getDocFromServer, getFirestore, runTransaction, serverTimestamp } from 'https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js';

export function connectProgressCloud(config){
 const app=initializeApp(config);
 const auth=getAuth(app), db=getFirestore(app);
 const provider=new GoogleAuthProvider();
 provider.setCustomParameters({prompt:'select_account'});
 const reference=()=>doc(db,'mandarinProgress',auth.currentUser.uid);
 const unpack=snapshot=>snapshot.exists()?JSON.parse(snapshot.data().payload):null;
 return {
  watch:callback=>onAuthStateChanged(auth,callback),
  login:()=>signInWithPopup(auth,provider),
  logout:()=>signOut(auth),
  restore:async()=>unpack(await getDocFromServer(reference())),
  save(merge){
   const target=reference();
   return runTransaction(db,async tx=>{
    const payload=JSON.stringify(merge(unpack(await tx.get(target))));
    if(new TextEncoder().encode(payload).length>500000)throw Error('Backup is too large');
    tx.set(target,{payload,updatedAt:serverTimestamp()});
   });
  },
 };
}
