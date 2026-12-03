"""Prepare chart audio from the original isolated clips restored from media/.

Run once after unpacking media. Time stretching keeps the original pitch;
finals repeat with a pause so learners can copy the mouth movement.
"""
from pathlib import Path
import subprocess
import tempfile

audio = Path(__file__).resolve().parents[1] / 'dist' / 'audio'
for source in sorted(audio.glob('pinyin-*.mp3')):
    with tempfile.TemporaryDirectory() as directory:
        target = Path(directory) / 'slow.mp3'
        filters = 'atempo=0.68'
        if source.name.startswith('pinyin-finals-'):
            filters += ',asplit=2[a][b];[a]apad=pad_dur=0.45[a1];[a1][b]concat=n=2:v=0:a=1'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(source),
                        '-filter_complex', filters, '-ar', '24000', '-ac', '1',
                        '-b:a', '64k', str(target)], check=True)
        source.write_bytes(target.read_bytes())
