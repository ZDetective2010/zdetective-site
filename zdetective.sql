CREATE TABLE IF NOT EXISTS profile (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL,
  followers INTEGER DEFAULT 0,
  following INTEGER DEFAULT 0,
  real_name TEXT,
  location TEXT,
  bio TEXT,
  link TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO profile (username, followers, following, real_name, location, bio, link)
VALUES ('zu_na_ed_26', 4672, 468, 'Kazi ZuNæ(。•_•)D', 'Libre Palestine', '🌎 🕳️ 🇵🇸🍉', 'https://guns.lol/zdetective');
