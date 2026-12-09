import math
import os
import struct
import wave

SR = 44100
DURATION = 50

def envelope(t):
    return min(1.0, t / 2.2) * min(1.0, max(0.0, (DURATION - t) / 2.4))

def write_track(path, sfx=False):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    # This is newly generated instrumental audio; no commercial recordings or samples.
    events = [2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 36, 39, 42, 46]
    with wave.open(path, "wb") as out:
        out.setnchannels(2)
        out.setsampwidth(2)
        out.setframerate(SR)
        frames = bytearray()
        for n in range(SR * DURATION):
            t = n / SR
            fade = envelope(t)
            if sfx:
                value = 0.0
                for i, start in enumerate(events):
                    x = t - start
                    if 0 <= x < 0.62:
                        freq = 115 + (i % 4) * 38 + 360 * x
                        value += math.sin(2 * math.pi * freq * x) * math.exp(-7.5 * x) * 0.09
                        value += math.sin(2 * math.pi * 42 * x) * math.exp(-12 * x) * 0.045
            else:
                # Slow cinematic minor-key pad with a changing four-chord cycle.
                chord_index = int(t / 6.25) % 4
                roots = [110.0, 82.41, 130.81, 98.0]
                root = roots[chord_index]
                pulse = (0.5 + 0.5 * math.sin(2 * math.pi * 1.35 * t)) ** 4
                value = 0.0
                for j, interval in enumerate([0, 3, 7, 10]):
                    freq = root * (2 ** (interval / 12))
                    value += math.sin(2 * math.pi * freq * t + j * 0.32) * (0.13 / (j + 1))
                value += math.sin(2 * math.pi * root * 0.5 * t) * pulse * 0.09
                value += math.sin(2 * math.pi * 440 * t) * (0.014 if int(t * 2) % 8 == 0 else 0)
                # A gentle rise in the last third adds momentum to the reveal.
                swell = 0.8 + 0.2 * min(1.0, t / 36)
                value *= 0.46 * swell
            sample = int(max(-1.0, min(1.0, value * fade)) * 32767)
            frames.extend(struct.pack("<hh", sample, sample))
        out.writeframes(frames)

if __name__ == "__main__":
    write_track("public/ambient.wav")
    write_track("public/sfx.wav", sfx=True)
