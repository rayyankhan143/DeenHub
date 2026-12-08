# Records one short sample line with a few free voices, so the owner can
# compare them and pick one (public/narration/samples/<voice>.mp3).
import asyncio, os
import edge_tts

DIR = "public/narration/samples"
os.makedirs(DIR, exist_ok=True)
TEXT = ("To the people of Aad, Allaah sent their brother Hood. O my people, he said, worship Allaah. "
        "You have no god other than Him. And Haajar said: then He will not neglect us.")
VOICES = [
    ("en-GB-RyanNeural", "-10%", "-6Hz"),
    ("en-GB-ThomasNeural", "-10%", "-4Hz"),
    ("en-US-AndrewMultilingualNeural", "-10%", "-8Hz"),
    ("en-US-BrianMultilingualNeural", "-10%", "-6Hz"),
    ("en-US-ChristopherNeural", "-8%", "-4Hz"),
]

async def main():
    for name, rate, pitch in VOICES:
        path = f"{DIR}/{name}.mp3"
        if os.path.exists(path):
            continue
        try:
            await edge_tts.Communicate(TEXT, name, rate=rate, pitch=pitch).save(path)
            print("recorded", name)
        except Exception as e:
            print("failed", name, e)

asyncio.run(main())
