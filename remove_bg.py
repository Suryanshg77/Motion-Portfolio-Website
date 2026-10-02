from rembg import remove, new_session
from PIL import Image

input_path = 'C:/Users/shgau/.gemini/antigravity/brain/98623aff-cb42-4bed-ae23-dd4a0f10fbc2/.user_uploaded/media_1790978565470.png'
output_path = 'public/tortoise-logo.png'

print("Initializing u2net session...")
session = new_session("u2net")
print("Opening image...")
inp = Image.open(input_path)
print("Removing background...")
out = remove(inp, session=session)
print("Saving image...")
out.save(output_path)
print("Done!")
