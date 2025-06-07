from http.server import SimpleHTTPRequestHandler, HTTPServer
import os
import json

VIDEO_DIR = "videos"

class CustomHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/videolist":
            video_files = [f for f in os.listdir(VIDEO_DIR) if f.lower().endswith(('.mp4', '.webm', '.mov', '.avi'))]
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps(video_files).encode())
        else:
            super().do_GET()

PORT = 8000
with HTTPServer(("", PORT), CustomHandler) as httpd:
    print(f"Serving at http://localhost:{PORT}")
    httpd.serve_forever()
