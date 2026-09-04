#!/usr/bin/env python3
"""ZDetective portfolio backend.

This lightweight Python server provides the same core functionality as the
project's PHP API while keeping the implementation in one file and avoiding
external dependencies.

Features:
- SQLite-backed profile storage
- Project listing endpoint
- Contact form submission endpoint
- Optional profile stats updates
- Static file serving for the portfolio site
- CORS support for local and hosted frontends
"""

from __future__ import annotations

import json
import sqlite3
from datetime import datetime
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlparse, parse_qs

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "zdetective.db"
HOST = "0.0.0.0"
PORT = 8000
ALLOWED_ORIGINS = {
    "https://zdetective.vercel.app",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:8000",
    "http://127.0.0.1:8000",
}


def current_timestamp() -> str:
    return datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S")


def init_db() -> None:
    conn = sqlite3.connect(DB_PATH)
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS profile (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL UNIQUE,
            followers INTEGER DEFAULT 0,
            following INTEGER DEFAULT 0,
            real_name TEXT,
            location TEXT,
            bio TEXT,
            link TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
        """
    )
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS contacts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            message TEXT NOT NULL,
            subject TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            is_read INTEGER DEFAULT 0
        )
        """
    )
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS projects (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT,
            tag TEXT,
            link TEXT,
            github TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
        """
    )

    conn.execute(
        """
        INSERT OR IGNORE INTO profile (
            username, followers, following, real_name, location, bio, link
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
        """,
        (
            "zu_na_ed_26",
            4672,
            468,
            "Kazi ZuNæ(。•_•)D",
            "Libre Palestine",
            "🌎 🕳️ 🇵🇸🍉",
            "https://guns.lol/zdetective",
        ),
    )

    conn.execute(
        """
        INSERT OR IGNORE INTO projects (title, description, tag, link, github)
        VALUES
            ('ZDetective personal brand', 'A dark, modern identity experience built for a personal online presence with profile-first storytelling and sharp visual impact.', 'Portfolio', 'https://zdetective.vercel.app/', 'https://github.com/ZDetective2010/zdetective-site'),
            ('Digital activism / message design', 'Visual concepts shaped around purpose, identity, and impact — made to speak clearly and boldly across digital platforms.', 'Creative', 'https://guns.lol/zdetective', '#contact'),
            ('Personal web presence', 'Future-ready portfolio work focused on clean sections, strong CTA flow, and mobile-friendly presentation for personal branding.', 'Web', '#home', '#contact')
        """
    )

    conn.commit()
    conn.close()


def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def json_response(handler, payload, status=200):
    body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    handler.send_response(status)
    handler.send_header("Content-Type", "application/json; charset=utf-8")
    handler.send_header("Content-Length", str(len(body)))
    handler.send_header("Access-Control-Allow-Origin", handler.headers.get("Origin", "*"))
    handler.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
    handler.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
    handler.end_headers()
    handler.wfile.write(body)


def handle_profile() -> dict:
    conn = get_connection()
    try:
        row = conn.execute(
            "SELECT * FROM profile WHERE username = ? LIMIT 1",
            ("zu_na_ed_26",),
        ).fetchone()
        if row is None:
            conn.execute(
                "INSERT INTO profile (username, followers, following, real_name, location, bio, link) VALUES (?, ?, ?, ?, ?, ?, ?)",
                (
                    "zu_na_ed_26",
                    4672,
                    468,
                    "Kazi ZuNæ(。•_•)D",
                    "Libre Palestine",
                    "🌎 🕳️ 🇵🇸🍉",
                    "https://guns.lol/zdetective",
                ),
            )
            conn.commit()
            row = conn.execute(
                "SELECT * FROM profile WHERE username = ? LIMIT 1",
                ("zu_na_ed_26",),
            ).fetchone()
        return dict(row)
    finally:
        conn.close()


def handle_projects() -> list[dict]:
    conn = get_connection()
    try:
        rows = conn.execute(
            "SELECT * FROM projects ORDER BY created_at DESC"
        ).fetchall()
        return [dict(row) for row in rows]
    finally:
        conn.close()


def handle_contact_post(data: dict):
    if not data or not isinstance(data, dict):
        return {"error": "Missing request body"}, 400

    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip()
    message = str(data.get("message", "")).strip()
    subject = str(data.get("subject", "")).strip()

    if not name or not email or not message:
        return {"error": "Missing required fields: name, email, message"}, 400

    if "@" not in email or "." not in email:
        return {"error": "Invalid email format"}, 400

    conn = get_connection()
    try:
        cursor = conn.execute(
            "INSERT INTO contacts (name, email, subject, message, created_at) VALUES (?, ?, ?, ?, ?)",
            (name, email, subject, message, current_timestamp()),
        )
        conn.commit()
        return {
            "success": True,
            "message": "Message received! I'll get back to you soon.",
            "id": cursor.lastrowid,
        }, 200
    finally:
        conn.close()


def handle_profile_stats(data: dict):
    if not isinstance(data, dict):
        return {"error": "Invalid request body"}, 400

    followers = int(data.get("followers", 0) or 0)
    following = int(data.get("following", 0) or 0)

    conn = get_connection()
    try:
        conn.execute(
            "UPDATE profile SET followers = ?, following = ?, updated_at = ? WHERE username = ?",
            (followers, following, current_timestamp(), "zu_na_ed_26"),
        )
        conn.commit()
        return {"success": True, "followers": followers, "following": following}, 200
    finally:
        conn.close()


def send_file(handler, rel_path: str):
    path = (BASE_DIR / rel_path).resolve()
    try:
        if not path.is_relative_to(BASE_DIR):
            raise ValueError
    except Exception:
        handler.send_error(403, "Forbidden")
        return

    if path.is_dir():
        path = path / "index.html"

    if not path.exists() or not path.is_file():
        handler.send_error(404, "Not found")
        return

    content_type = "text/html; charset=utf-8"
    if path.suffix.lower() == ".css":
        content_type = "text/css; charset=utf-8"
    elif path.suffix.lower() == ".js":
        content_type = "application/javascript; charset=utf-8"
    elif path.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp", ".gif"}:
        content_type = "image/" + path.suffix.lower().lstrip(".")
    elif path.suffix.lower() in {".svg"}:
        content_type = "image/svg+xml"

    data = path.read_bytes()
    handler.send_response(200)
    handler.send_header("Content-Type", content_type)
    handler.send_header("Content-Length", str(len(data)))
    handler.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
    handler.send_header("Pragma", "no-cache")
    handler.send_header("Access-Control-Allow-Origin", handler.headers.get("Origin", "*"))
    handler.end_headers()
    handler.wfile.write(data)


class ZDetectiveHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        parsed = urlparse(self.path)
        pathname = parsed.path

        if pathname == "/api/profile":
            json_response(self, handle_profile())
            return

        if pathname == "/api/projects":
            json_response(self, handle_projects())
            return

        if pathname in {"/", "/index.html", "/zdetective.html"}:
            if pathname == "/":
                send_file(self, "index.html")
            else:
                send_file(self, pathname.lstrip("/"))
            return

        if pathname.startswith("/assets/") or pathname.startswith("/"):
            normalized = pathname.lstrip("/")
            if normalized and (BASE_DIR / normalized).exists():
                send_file(self, normalized)
                return

        send_file(self, "index.html")

    def do_POST(self):
        parsed = urlparse(self.path)
        pathname = parsed.path

        if pathname == "/api/contact":
            content_length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(content_length)
            try:
                body = json.loads(raw.decode("utf-8"))
            except Exception:
                body = {}
            result, status = handle_contact_post(body)
            json_response(self, result, status)
            return

        if pathname == "/api/profile-stats":
            content_length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(content_length)
            try:
                body = json.loads(raw.decode("utf-8"))
            except Exception:
                body = {}
            result, status = handle_profile_stats(body)
            json_response(self, result, status)
            return

        json_response(self, {"error": "Endpoint not found"}, 404)

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", self.headers.get("Origin", "*"))
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.send_header("Content-Length", "0")
        self.end_headers()

    def log_message(self, format, *args):
        # Keep console output clean.
        return


def main() -> None:
    init_db()
    server = ThreadingHTTPServer((HOST, PORT), ZDetectiveHandler)
    print(f"ZDetective server running on http://{HOST}:{PORT}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server...")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
