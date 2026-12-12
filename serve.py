"""Serveur local de développement Cach'muka.

Comme `python -m http.server`, mais il interdit au navigateur de garder
les fichiers en cache : chaque rechargement affiche la dernière version.

Lancer :  python serve.py      puis ouvrir http://localhost:5173
"""
import http.server
import socketserver
import sys
from pathlib import Path

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 5173
ROOT = Path(__file__).resolve().parent


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        self.send_header("Expires", "0")
        super().end_headers()


class Server(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


if __name__ == "__main__":
    with Server(("127.0.0.1", PORT), NoCacheHandler) as httpd:
        print(f"Cach'muka : http://localhost:{PORT}  (Ctrl+C pour arrêter)")
        httpd.serve_forever()
