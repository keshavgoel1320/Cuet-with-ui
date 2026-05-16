import os
import shutil
from pathlib import Path

def shorten_name(name):
    # e.g., 11th_commerce__accountancy__01_introduction_to_accounting__1_introduction_to_accounting
    # Let's split by '__'
    parts = name.split('__')
    if len(parts) >= 3:
        # Keep class, subject, and chapter name, but drop the redundant trailing part
        # 0: 11th_commerce, 1: accountancy, 2: 01_introduction_to_accounting, 3: 1_introduction_to_accounting
        # We can just join the first 3 parts
        short_name = "__".join(parts[:3])
        # If still too long, truncate it
        if len(short_name) > 80:
            short_name = short_name[:80].rstrip('_')
        return short_name
    return name[:80] # Fallback truncate

src_dir = r"\\?\c:\Users\Aryan\Desktop\without ui\CUET\cuet-rag\material from new pipeline\output"
dst_dir = r"\\?\c:\Users\Aryan\Desktop\with ui\Cuet-with-ui\data\artifacts\output"

if not os.path.exists(dst_dir):
    os.makedirs(dst_dir)

print(f"Source: {src_dir}")
print(f"Destination: {dst_dir}")

copied_count = 0
for item in os.listdir(src_dir):
    src_path = os.path.join(src_dir, item)
    if os.path.isdir(src_path) and item != ".gitkeep":
        if item.startswith("leac"):
            # Already copied in the new system possibly, or keep original name
            short_item = item
        else:
            short_item = shorten_name(item)
            
        dst_path = os.path.join(dst_dir, short_item)
        
        if not os.path.exists(dst_path):
            print(f"Copying {item} -> {short_item}")
            shutil.copytree(src_path, dst_path)
            copied_count += 1
        else:
            print(f"Skipping {short_item}, already exists.")

print(f"Copied {copied_count} directories.")
