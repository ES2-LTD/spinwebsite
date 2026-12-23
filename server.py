#!/usr/bin/env python3
import http.server
import socketserver
import os
from urllib.parse import unquote

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        # Get the path and decode it
        path = unquote(self.path)
        
        # Remove query string if present
        if '?' in path:
            path = path.split('?')[0]
        
        # If path is '/', serve index.html
        if path == '/':
            path = '/index.html'
        # If path doesn't end with .html, try adding it
        elif not path.endswith('.html') and not path.endswith('.css') and not path.endswith('.js') and not path.endswith('.png') and not path.endswith('.jpg') and not path.endswith('.jpeg') and not path.endswith('.svg') and not path.endswith('.ico') and not path.endswith('.woff') and not path.endswith('.woff2') and not path.endswith('.ttf'):
            # Check if the file exists without .html first
            if os.path.exists(path.lstrip('/')):
                pass  # File exists as-is
            else:
                # Try with .html extension
                path += '.html'
        
        # Update the path for the parent handler
        self.path = path
        
        # Call the parent do_GET
        return super().do_GET()

PORT = 8000

with socketserver.TCPServer(("", PORT), CustomHTTPRequestHandler) as httpd:
    print(f"Server running at http://localhost:{PORT}")
    httpd.serve_forever()
