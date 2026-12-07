import math, os, struct, wave

def write_ambient(path, seconds=45, sr=44100):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with wave.open(path, "wb") as out:
        out.setnchannels(2); out.setsampwidth(2); out.setframerate(sr)
        frames=bytearray()
        for n in range(sr*seconds):
            t=n/sr
            fade=min(1.0,t/2,(seconds-t)/2)
            # restrained warm pad; quiet enough to sit under narration
            tone=(math.sin(2*math.pi*110*t)*.22+
                  math.sin(2*math.pi*164.81*t)*.12+
                  math.sin(2*math.pi*220*t)*.06)
            sample=int(tone*fade*.055*32767)
            frames.extend(struct.pack("<hh",sample,sample))
        out.writeframes(frames)

def write_sfx(path, seconds=45, sr=44100):
    events=[(2.8,"soft"),(12.8,"soft"),(18.2,"soft"),(28.0,"soft"),(32.2,"soft"),(37.0,"soft")]
    with wave.open(path,"wb") as out:
        out.setnchannels(2); out.setsampwidth(2); out.setframerate(sr)
        frames=bytearray()
        for n in range(sr*seconds):
            t=n/sr; value=0.0
            for start,_ in events:
                x=t-start
                if 0<=x<.34:
                    value += math.sin(2*math.pi*(160+480*x)*x)*math.exp(-10*x)*.045
            sample=int(max(-1,min(1,value))*32767)
            frames.extend(struct.pack("<hh",sample,sample))
        out.writeframes(frames)

if __name__=="__main__":
    os.makedirs("public",exist_ok=True)
    write_ambient("public/ambient.wav")
    write_sfx("public/sfx.wav")
