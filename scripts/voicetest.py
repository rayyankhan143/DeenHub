# Records name candidates, then lists the phonemes a speech model hears.
import asyncio, subprocess, json, edge_tts, torch, soundfile as sf, numpy as np
from transformers import AutoProcessor, AutoModelForCTC

CANDS = {
 "Isma'il": ["Ismah-eel", "Is-mah-eel", "Isma eel", "Ismaaeel", "Ismaa eel", "Ismaa-ill", "Iss-mah-eel", "Isma-ill"],
 "Isra'il": ["Israh-eel", "Is-rah-eel", "Isra eel", "Israa eel", "Iz-rah-eel"],
 "Idris": ["Idrees", "Id-reess", "Idd-rees", "Idreess"],
 "Ya'uq": ["Ya-ooq", "Yah-ooq", "Yah-oowq"],
 "Mi'raj": ["Mi-raaj", "Mih-raaj", "Meeraaj"],
 "du'a": ["du-aa", "doo-aa", "duaa", "doo-ah"],
 "Aishah": ["Aa-ishah", "Aah-isha", "Aisha"],
 "Ka'bah": ["Kaabah", "Kah-bah", "Kaaba"],
 "Harun": ["Haaroon", "Haroon"],
 "Shaytan": ["Shaytaan", "Shaitaan"],
 "Ibn": ["Ibn Katheer", "Ibn Abbaas", "Ibn Is-haaq"],
 "Ishaq": ["Is-haaq", "Is-haaq's"],
 "Ibrahim": ["Ib-raheem", "Ib-raheem's", "Ib-raheem, Ismah-eel, Is-haaq and Yah-qoob"],
 "Yaqub": ["Yah-qoob", "Yah-qoob's", "Yah-qoob, also called Israh-eel"],
 "Iblis": ["Ib-lees", "Ib-leess"],
 "Zamzam": ["Zamzam", "Haajar and Ismah-eel"],
 "Rifqa": ["Rifqa", "Rif-qah", "Harran", "Haarraan"],
}
VOICES = [("en-GB-RyanNeural", "-12%", "-10Hz")]
import subprocess as _s; print(_s.run(["edge-tts","--list-voices"],capture_output=True,text=True).stdout)

proc = AutoProcessor.from_pretrained("facebook/wav2vec2-lv-60-espeak-cv-ft")
model = AutoModelForCTC.from_pretrained("facebook/wav2vec2-lv-60-espeak-cv-ft")

def phonemes(path):
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", path, "-ar", "16000", "-ac", "1", "/tmp/x.wav"], check=True)
    a, sr = sf.read("/tmp/x.wav")
    x = proc(a, sampling_rate=16000, return_tensors="pt").input_values
    with torch.no_grad(): ids = model(x).logits.argmax(-1)
    return proc.batch_decode(ids)[0]

async def main():
    out = []
    for v, rate, pitch in VOICES:
        for name, cands in CANDS.items():
            for c in cands:
                p = f"/tmp/{abs(hash(c))}.mp3"
                await edge_tts.Communicate(f"Then {c} said.", v, rate=rate, pitch=pitch).save(p)
                ph = phonemes(p)
                print(f"{name:10} | {c:24} | {ph}", flush=True)
    # reference: plain English words, so we know how the model writes vowels
    for w in ["Then I said.", "Then he said.", "Then it said.", "Then eat said."]:
        await edge_tts.Communicate(w, "en-GB-RyanNeural").save("/tmp/r.mp3")
        print(f"REF        | {w:24} | {phonemes('/tmp/r.mp3')}", flush=True)
    # deepen chain check
    await edge_tts.Communicate("To the people of Aad, Allah sent their brother Hood.", "en-GB-RyanNeural", rate="-12%", pitch="-10Hz").save("/tmp/d.mp3")
    r = subprocess.run(["ffmpeg", "-y", "-i", "/tmp/d.mp3", "-af", "asetrate=24000*0.92,aresample=24000,atempo=1.0869565,equalizer=f=110:t=q:w=1:g=3,loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "24000", "-ac", "1", "-c:a", "libmp3lame", "-q:a", "3", "/tmp/d2.mp3"], capture_output=True, text=True)
    print("ffmpeg rc", r.returncode, r.stderr[-300:])

asyncio.run(main())
