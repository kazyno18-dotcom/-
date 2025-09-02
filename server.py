#!/usr/bin/env python3
"""
Simple HTTP server for serving the Tabisuke Travel website
"""
import http.server
import socketserver
import os
import sys
from pathlib import Path

# Set the directory to serve files from
os.chdir('/home/user/webapp')

PORT = 8000
Handler = http.server.SimpleHTTPRequestHandler

print(f"Starting HTTP server on port {PORT}")
print(f"Serving files from: {os.getcwd()}")
print(f"Website available at: http://localhost:{PORT}")

try:
    with socketserver.TCPServer(("0.0.0.0", PORT), Handler) as httpd:
        print(f"Server started successfully!")
        sys.stdout.flush()
        httpd.serve_forever()
except KeyboardInterrupt:
    print("\nServer stopped by user")
except Exception as e:
    print(f"Error starting server: {e}")
    sys.exit(1)