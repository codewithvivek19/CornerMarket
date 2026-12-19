"""Preview the site with clean addresses: python3 v2/tools/serve.py [port]"""
import functools
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

SITE = Path(__file__).resolve().parents[2]


class Handler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        p = Path(super().translate_path(path))
        return str(p if p.exists() else p.with_name(p.name + ".html"))


port = int(sys.argv[1]) if len(sys.argv) > 1 else 4173
print(f"http://localhost:{port}/")
ThreadingHTTPServer(("127.0.0.1", port), functools.partial(Handler, directory=SITE)).serve_forever()
