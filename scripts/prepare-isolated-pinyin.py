"""Reproduce the isolated charts from the remastered example recordings."""
from pathlib import Path
from array import array
import subprocess

AUDIO = Path(__file__).resolve().parents[1] / 'dist' / 'audio'
RATE = 24000
FINALS = [
 [(163,384),(203,399),(181,485),(150,373),(150,367),(158,384)],
 [(141,476),(162,537),(260,510),(280,505),(138,430),(211,450),(210,438),(275,470),(182,382),(215,455),(153,342),(225,444),(294,542),(156,502)],
 [(254,465),(177,481),(237,540),(317,544),(164,535),(320,561),(140,551),(149,556)],
 [(294,481),(160,455),(294,590),(190,502),(160,480),(142,508),(161,484),(309,548)],
]
INITIALS = [
 [(131,145),(132,249),(135,177),(124,181)],[(130,147),(132,242),(136,178),(135,186)],
 [(126,146),(131,252),(128,226)],[(127,220),(132,293),(130,299)],
 [(132,202),(134,310),(127,298),(127,197)],[(129,218),(128,282),(130,235)],
]
ALIASES = {
 'chart-finals-1-3':'kou', 'chart-initials-0-0':'chart-finals-0-0',
 'chart-initials-0-2':'ma1','chart-initials-2-1':'kan',
 'chart-initials-2-2':'chart-finals-1-2','chart-initials-3-1':'qi',
 'chart-initials-4-3':'letter-0-2','chart-initials-5-2':'chart-finals-2-0',
}

def create_clip(group, row, column, start, end):
    suffix = f'{group}-{row}-{column}'
    example = 'chart-' + suffix
    source = AUDIO / (ALIASES.get(example, example) + '.mp3')
    data = subprocess.check_output(['ffmpeg','-v','error','-i',str(source),'-f','s16le','-ar',str(RATE),'-ac','1','-'])
    first, last = start * RATE // 1000, end * RATE // 1000
    clip = array('h', data[first*2:last*2])
    if not clip or not max(map(abs, clip)):
        raise ValueError(f'No audio in {suffix}')
    fade = min(len(clip)//4, (2 if group=='initials' else 9)*RATE//1000)
    gain = min(22000 / max(map(abs,clip)), 30)
    for i, value in enumerate(clip):
        clip[i] = round(value*gain*min(1, (i+1)/fade, (len(clip)-i)/fade))
    count = 3 if group=='initials' and end-start<=25 else 2 if group=='initials' else 1
    silence = lambda ms: bytes(2*ms*RATE//1000)
    content = silence(85) + silence(165).join([clip.tobytes()]*count) + silence(240)
    subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(RATE),'-ac','1','-i','-','-b:a','56k',str(AUDIO / ('pinyin-'+suffix+'.mp3'))],input=content,check=True)

if __name__ == '__main__':
    for group, rows in [('finals',FINALS),('initials',INITIALS)]:
        for row, clips in enumerate(rows):
            for column, (start,end) in enumerate(clips):
                create_clip(group,row,column,start,end)
