"""Local-only demo server. POST /api/validate validates DOM-generated XML."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from functools import partial
from core import ROOT, validate, build
class Handler(SimpleHTTPRequestHandler):
    def guess_type(self, path):
        mime = super().guess_type(path)
        if mime.startswith("text/") or mime in ("application/xml", "application/javascript"):
            mime += "; charset=utf-8"
        return mime
    def do_POST(self):
        if self.path != '/api/validate': self.send_error(404); return
        try:
            length = int(self.headers.get('Content-Length', '0'))
            if not 0 < length <= 1_000_000: raise ValueError('Невалиден размер')
            doc = validate(self.rfile.read(length))
            result = {'valid': True, 'message': 'Валиден по DTD и бизнес правилата: '+doc.findtext('name')}
            status = 200
        except Exception as error:
            result = {'valid': False, 'message': str(error)}; status = 400
        body = json.dumps(result, ensure_ascii=False).encode('utf-8')
        self.send_response(status); self.send_header('Content-Type','application/json; charset=utf-8')
        self.send_header('Content-Length',str(len(body))); self.end_headers(); self.wfile.write(body)
if __name__ == '__main__':
    build()
    print('Отворете http://127.0.0.1:8000/web/ - Ctrl+C за спиране', flush=True)
    ThreadingHTTPServer(('127.0.0.1',8000), partial(Handler,directory=str(ROOT))).serve_forever()
