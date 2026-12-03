"""Remaster Mandarin teaching audio. Requires FFmpeg, NumPy and praat-parselmouth.

Pass the original (unprocessed) MP3 directory and the destination directory.
The pinyin model clips come from prepare-pinyin-audio.py before this step.
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import argparse
import subprocess

import numpy as np
import parselmouth
from parselmouth.praat import call


RATE = 24000
FRAME = RATE // 100
CONTEXT_CLIPS = {
    # Preserve the particles as spoken in an actual phrase.
    'particle-ma': ('question', 1005, 1320),
    'particle-le': ('course-dialogue-11-4', 604, 815),
    'particle-zhe': ('culture-2-2', 555, 679),
    'particle-ne': ('course-dialogue-0-1', 2290, 2580),
}


def ffmpeg(*args, data=None):
    return subprocess.run(
        ['ffmpeg', '-loglevel', 'error', '-nostdin', *args],
        input=data, stdout=subprocess.PIPE, check=True
    ).stdout


def decode(path):
    raw = ffmpeg('-i', str(path), '-ar', str(RATE), '-ac', '1', '-f', 'f32le', '-')
    return np.frombuffer(raw, dtype='<f4').copy()


def speech_region(samples):
    windows = samples[:len(samples)//FRAME*FRAME].reshape(-1, FRAME)
    energy = np.sqrt(np.mean(windows**2, axis=1))
    active = np.flatnonzero(energy >= max(.0004, energy.max() * .013))
    if not len(active):
        raise ValueError('No speech detected')
    start = max(0, active[0] * FRAME - 2 * FRAME)
    end = min(len(samples), (active[-1] + 3) * FRAME)
    return samples[start:end].copy()


def teach_pitch(samples, relative_points):
    """Give the reference syllable an explicit contour with formants intact."""
    sound = parselmouth.Sound(samples, RATE)
    pitch = sound.to_pitch(time_step=.008, pitch_floor=85, pitch_ceiling=650)
    frequency = pitch.selected_array['frequency']
    voiced = frequency > 0
    times = pitch.xs()[voiced]
    center = np.median(frequency[voiced])
    manipulation = call(sound, 'To Manipulation', .008, 85, 650)
    tier = call('Create PitchTier', 'Mandarin tone model', 0, sound.duration)
    for fraction, scale in relative_points:
        call(tier, 'Add point', times[0] + fraction * (times[-1] - times[0]), center * scale)
    call([tier, manipulation], 'Replace pitch tier')
    return call(manipulation, 'Get resynthesis (overlap-add)').values[0].astype(np.float32)


def slower(samples, tempo):
    raw = ffmpeg(
        '-f', 'f32le', '-ar', str(RATE), '-ac', '1', '-i', '-',
        '-af', f'rubberband=tempo={tempo}:transients=crisp:phase=laminar',
        '-f', 'f32le', '-', data=samples.astype('<f4').tobytes()
    )
    return np.frombuffer(raw, dtype='<f4').copy()


def pad_and_level(samples, repeat=False):
    windows = samples[:len(samples)//FRAME*FRAME].reshape(-1, FRAME)
    energy = np.sqrt(np.mean(windows**2, axis=1))
    speech = energy[energy >= energy.max() * .085]
    gain = min(.105 / np.sqrt(np.mean(speech**2)), .79 / np.max(np.abs(samples)), 4)
    samples = samples * gain
    fade_length = min(RATE // 250, len(samples) // 4)
    taper = np.linspace(0, 1, fade_length)
    samples[:fade_length] *= taper
    samples[-fade_length:] *= taper[::-1]
    if repeat:
        samples = np.concatenate((samples, np.zeros(RATE * 32 // 100), samples))
    return np.pad(samples, (RATE * 11 // 100, RATE * 26 // 100))


def remaster(name, source, destination):
    if name in CONTEXT_CLIPS:
        filename, start, end = CONTEXT_CLIPS[name]
        clip = decode(source / f'{filename}.mp3')[start*RATE//1000:end*RATE//1000]
    else:
        clip = decode(source / f'{name}.mp3')
    clip = speech_region(clip)
    repeat = name.startswith('pinyin-initials-') and len(clip) < RATE * .17
    if name in ('ma1', 'ma2', 'ma3', 'ma4', 'chart-initials-1-3'):
        contours = {
            'ma1': [(0,.985), (1,1.025)],
            'ma2': [(0,.91), (.30,.875), (.60,1.02), (1,1.32)],
            'ma3': [(0,1.10), (.47,.81), (.62,.83), (1,1.19)],
            'ma4': [(0,1.23), (.22,1.22), (.61,.99), (1,.72)],
            'chart-initials-1-3': [(0,.94), (.29,.89), (.56,1), (1,1.29)],
        }
        clip = teach_pitch(slower(clip, .67), contours[name])
    elif name.startswith('pinyin-initials-'):
        # Keep stop releases and aspiration at their original speed.
        pass
    else:
        duration = len(clip) / RATE
        tempo = .69 if name.startswith('pinyin-finals-') else .75 if duration < .57 else .79
        clip = slower(clip, tempo)
    output = pad_and_level(clip, repeat)
    ffmpeg('-y', '-f', 'f32le', '-ar', str(RATE), '-ac', '1', '-i', '-',
           '-b:a', '56k', str(destination / f'{name}.mp3'), data=output.astype('<f4').tobytes())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path)
    parser.add_argument('destination', type=Path)
    args = parser.parse_args()
    if args.source.resolve() == args.destination.resolve():
        parser.error('Use an unprocessed source directory separate from the destination.')
    names = {path.stem for path in args.source.glob('*.mp3')}
    if not names:
        parser.error('No source recordings found.')
    args.destination.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(max_workers=6) as executor:
        list(executor.map(lambda name: remaster(name, args.source, args.destination),
                          sorted(names | CONTEXT_CLIPS.keys())))


if __name__ == '__main__':
    main()
