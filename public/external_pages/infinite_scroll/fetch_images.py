import os
import json

VIDEO_DIR = "../videos"
OUTPUT_DIR = "."  # or '.' if you're keeping everything in the same folder

# Ensure output folder exists
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Get all video files
videos = [f for f in os.listdir(VIDEO_DIR) if f.lower().endswith(('.mp4', '.webm', '.mov', '.avi'))]

# Save JSON list
with open(os.path.join(OUTPUT_DIR, "videolist.json"), "w") as f:
    json.dump(videos, f)

print(f"Saved {len(videos)} videos to {OUTPUT_DIR}/videolist.json")
