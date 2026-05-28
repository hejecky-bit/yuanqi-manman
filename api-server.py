#!/usr/bin/env python3
"""元气满满 Cloud Save API Server"""
import json, os, sys
from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse

DATA_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'data')
os.makedirs(DATA_DIR, exist_ok=True)

class APIHandler(BaseHTTPRequestHandler):
    def do_OPTIONS(self):
        self.send_cors()
        self.end_headers()

    def do_POST(self):
        path = urlparse(self.path).path
        if path == '/save':
            length = int(self.headers.get('Content-Length', 0))
            body = json.loads(self.rfile.read(length))
            name = body.get('name', '').strip()
            if not name:
                self.send_json(400, {'error': 'name required'})
                return
            data = body.get('data', {})
            data['_savedAt'] = body.get('savedAt', '')
            filepath = os.path.join(DATA_DIR, _safe(name) + '.json')
            with open(filepath, 'w', encoding='utf-8') as f:
                json.dump(data, f, ensure_ascii=False)
            self.send_json(200, {'ok': True})
        else:
            self.send_json(404, {'error': 'not found'})

    def do_GET(self):
        parsed = urlparse(self.path)
        q = {}
        if parsed.query:
            for pair in parsed.query.split('&'):
                if '=' in pair:
                    k, v = pair.split('=', 1)
                    q[k] = v
        path = parsed.path
        if path == '/load':
            name = q.get('name', '').strip()
            if not name:
                self.send_json(400, {'error': 'name required'})
                return
            filepath = os.path.join(DATA_DIR, _safe(name) + '.json')
            if os.path.exists(filepath):
                with open(filepath, 'r', encoding='utf-8') as f:
                    self.send_json(200, json.load(f))
            else:
                self.send_json(200, None)
        else:
            self.send_json(404, {'error': 'not found'})

    def send_json(self, status, data):
        self.send_response(status)
        self.send_cors()
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.end_headers()
        if data is not None:
            self.wfile.write(json.dumps(data, ensure_ascii=False).encode())

    def send_cors(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')

    def log_message(self, fmt, *a):
        sys.stderr.write('[API] %s\n' % (fmt % a))

def _safe(name):
    return ''.join(c for c in name if c.isalnum() or c in ' _-') or 'anonymous'

if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 25802
    server = HTTPServer(('127.0.0.1', port), APIHandler)
    print('Cloud Save API on http://127.0.0.1:%d' % port)
    server.serve_forever()
