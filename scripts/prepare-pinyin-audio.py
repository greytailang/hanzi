"""Extract pronunciation previews from the site's existing Mandarin audio."""
from array import array
from pathlib import Path
import subprocess
import sys

AUDIO = Path(__file__).resolve().parents[1] / 'dist' / 'audio'
RATE = 24000

# Milliseconds in the decoded source. Stop consonants keep their release and
# any aspiration. Vowels and nasal finals keep the glide and/or ending.
FINALS = [
    [(83, 250), (120, 244), (74, 282), (76, 247), (65, 238), (64, 287)],
    [(52, 302), (57, 378), (151, 351), (129, 345), (65, 305), (115, 311),
     (134, 294), (192, 362), (95, 269), (136, 310), (78, 217), (142, 280),
     (195, 391), (63, 340)],
    [(159, 324), (106, 334), (153, 366), (191, 391), (101, 348), (199, 390),
     (54, 370), (61, 337)],
    [(202, 344), (82, 284), (175, 430), (99, 341), (85, 333), (63, 390),
     (84, 351), (167, 306)],
]
INITIALS = [
    [('chart-finals-0-0', 64, 83), ('chart-initials-0-1', 59, 163),
     ('ma1', 54, 111), ('chart-initials-0-3', 80, 114)],
    [('chart-initials-1-0', 61, 80), ('chart-initials-1-1', 61, 158),
     ('chart-initials-1-2', 55, 94), ('chart-initials-1-3', 65, 104)],
    [('chart-initials-2-0', 65, 83), ('kan', 61, 165), ('chart-finals-1-2', 66, 152)],
    [('chart-initials-3-0', 68, 145), ('qi', 72, 199), ('chart-initials-3-2', 54, 205)],
    [('chart-initials-4-0', 64, 128), ('chart-initials-4-1', 60, 212),
     ('chart-initials-4-2', 50, 194), ('letter-0-2', 68, 108)],
    [('chart-initials-5-0', 70, 138), ('chart-initials-5-1', 64, 193),
     ('chart-finals-2-0', 66, 157)],
]


def silence(ms):
    return array('h', [0]) * (ms * RATE // 1000)


def preview(source, start, end, repeats, target):
    decoded = subprocess.check_output([
        'ffmpeg', '-v', 'error', '-i', str(AUDIO / f'{source}.mp3'),
        '-f', 's16le', '-ac', '1', '-ar', str(RATE), '-',
    ])
    speech = array('h', decoded)
    if sys.byteorder != 'little':
        speech.byteswap()
    clip = speech[start * RATE // 1000:end * RATE // 1000]
    peak = max(map(abs, clip), default=0)
    if not peak:
        raise ValueError(f'Silent clip for {target}')
    fade_samples = min(3 * RATE // 1000, len(clip) // 4)
    for i, value in enumerate(clip):
        taper = min(1, i / fade_samples, (len(clip) - i - 1) / fade_samples)
        clip[i] = round(value * taper * 19500 / peak)
    result = silence(30) + clip
    if repeats:
        result += silence(170) + clip
    result += silence(280)
    if sys.byteorder != 'little':
        result.byteswap()
    subprocess.run([
        'ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ac', '1', '-ar', str(RATE),
        '-i', '-', '-b:a', '48k', str(AUDIO / f'{target}.mp3'),
    ], input=result.tobytes(), check=True)


def main():
    for row, finals in enumerate(FINALS):
        for column, (start, end) in enumerate(finals):
            source = 'kou' if (row, column) == (1, 3) else f'chart-finals-{row}-{column}'
            preview(source, start, end, False, f'pinyin-finals-{row}-{column}')
    for row, initials in enumerate(INITIALS):
        for column, (source, start, end) in enumerate(initials):
            preview(source, start, end, end - start < 60, f'pinyin-initials-{row}-{column}')

    for source, start, end, target in [
        ('culture-6-1', 64, 535, 'rule-yi-tian'),
        ('culture-4-0', 1415, 1800, 'rule-yi-qi'),
        ('course-dialogue-8-4', 2470, 3315, 'rule-yi-huir'),
    ]:
        preview(source, start, end, False, target)


if __name__ == '__main__':
    main()
