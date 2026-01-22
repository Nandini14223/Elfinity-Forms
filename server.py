#!/usr/bin/env python3
"""
Simple HTTP Server for Elfinity Forms
This server allows you to run the Elfinity Forms application locally for testing
"""

import http.server
import socketserver
import os
from pathlib import Path

PORT = 8000
DIRECTORY = "."

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def end_headers(self):
        # Add CORS headers for local development
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', '*')
        super().end_headers()

def main():
    print(f"Starting Elfinity Forms server on http://localhost:{PORT}")
    print("Press Ctrl+C to stop the server")
    print("\nTo test the application:")
    print("- Open your browser and go to http://localhost:8000")
    print("- Try submitting forms to test email functionality")
    print("- Test responsive behavior by resizing your browser window")
    
    with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down server...")
            httpd.shutdown()

if __name__ == "__main__":
    main()