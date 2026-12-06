import asyncio, edge_tts, subprocess
from faster_whisper import WhisperModel
V=("en-GB-RyanNeural","-12%","-10Hz")
C=["This is in the Quran.","This is in the Kur-aan.","This is in the Qur-aan.","This is in the Koor-aan.","This is in the Qur'an.","This is in the Koran.","This is in the Kor-aan.",
"Allah says, in Soorah ar-Rahmaan.","Allah says, in Soorah ar-Rah-maan.","Allah says, in Soorah Ar Rahman.","Allah says, in Soorah ar-Rahhmaan.","Allah says, in Soorah ar-Rahmahn.",
"The Prophet, sallallahu alayhi wa sallam, said.","The Prophet, sallallaahu alayhi wa sallam, said.","The Prophet, sal-lal-laahu alayhi wa sallam, said.","The Prophet, sallal laahu alay-hi wa sallam, said.","The Prophet, salla-llaahu a-layhi wa sal-lam, said.",
"Allaah said, Be. And it was.","Soorah Taa Haa.","Soorah al-Ambiyaa.","Soorah ash-Shu-araa."]
async def main():
  for i,t in enumerate(C):
    await edge_tts.Communicate(t,V[0],rate=V[1],pitch=V[2]).save(f"o/{i}.mp3")
import os; os.makedirs("o",exist_ok=True)
asyncio.run(main())
m=WhisperModel("small.en",compute_type="int8")
for i,t in enumerate(C):
  import numpy as np
  raw=subprocess.run(["ffmpeg","-loglevel","error","-i",f"o/{i}.mp3","-f","f32le","-ac","1","-ar","16000","-"],capture_output=True).stdout
  segs,_=m.transcribe(np.frombuffer(raw,np.float32),beam_size=5,condition_on_previous_text=False)
  print(f"RESULT {i} | {t} || {' '.join(s.text for s in segs).strip()}")
