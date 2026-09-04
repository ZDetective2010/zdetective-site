<?php
/**
 * ZDetective Portfolio Backend
 * Handles profile data, contact submissions, and API endpoints
 */

// Configuration
define('DB_PATH', __DIR__ . '/zdetective.db');
define('ALLOWED_ORIGINS', ['https://zdetective.vercel.app', 'http://localhost:3000']);

// CORS Headers
header('Content-Type: application/json');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, ALLOWED_ORIGINS)) {
    header("Access-Control-Allow-Origin: $origin");
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

/**
 * Initialize SQLite Database
 */
function initializeDatabase() {
    try {
        $db = new PDO('sqlite:' . DB_PATH);
        $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

        $db->exec("CREATE TABLE IF NOT EXISTS profile (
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
        )");

        $db->exec("CREATE TABLE IF NOT EXISTS contacts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            message TEXT NOT NULL,
            subject TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            is_read INTEGER DEFAULT 0
        )");

        $db->exec("CREATE TABLE IF NOT EXISTS projects (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT,
            tag TEXT,
            link TEXT,
            github TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )");

        return $db;
    } catch (PDOException $e) {
        http_response_code(500);
        die(json_encode(['error' => 'Database initialization failed']));
    }
}

/**
 * Get Profile Data
 */
function getProfile() {
    try {
        $db = initializeDatabase();
        $stmt = $db->prepare("SELECT * FROM profile WHERE username = :username LIMIT 1");
        $stmt->execute([':username' => 'zu_na_ed_26']);
        $profile = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$profile) {
            $db->prepare("INSERT INTO profile (username, followers, following, real_name, location, bio, link) 
                         VALUES (?, ?, ?, ?, ?, ?, ?)")
                ->execute(['zu_na_ed_26', 4672, 468, 'Kazi ZuNæ(。•_•)D', 'Libre Palestine', '🌎 🕳️ 🇵🇸🍉', 'https://guns.lol/zdetective']);
            
            $stmt->execute([':username' => 'zu_na_ed_26']);
            $profile = $stmt->fetch(PDO::FETCH_ASSOC);
        }

        return $profile;
    } catch (PDOException $e) {
        return null;
    }
}

/**
 * Handle Contact Submission
 */
function submitContact() {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        http_response_code(405);
        return json_encode(['error' => 'Method not allowed']);
    }

    $data = json_decode(file_get_contents('php://input'), true);
    
    if (!$data || !isset($data['name'], $data['email'], $data['message'])) {
        http_response_code(400);
        return json_encode(['error' => 'Missing required fields']);
    }

    // Validate email
    if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        return json_encode(['error' => 'Invalid email format']);
    }

    try {
        $db = initializeDatabase();
        $stmt = $db->prepare("INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)");
        $stmt->execute([
            htmlspecialchars($data['name']),
            htmlspecialchars($data['email']),
            htmlspecialchars($data['subject'] ?? ''),
            htmlspecialchars($data['message'])
        ]);

        return json_encode([
            'success' => true,
            'message' => 'Message received! I\'ll get back to you soon.',
            'id' => $db->lastInsertId()
        ]);
    } catch (PDOException $e) {
        http_response_code(500);
        return json_encode(['error' => 'Failed to save message']);
    }
}

/**
 * Get All Projects
 */
function getProjects() {
    try {
        $db = initializeDatabase();
        $stmt = $db->prepare("SELECT * FROM projects ORDER BY created_at DESC");
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    } catch (PDOException $e) {
        return [];
    }
}

/**
 * Update Profile Stats
 */
function updateProfileStats($followers, $following) {
    try {
        $db = initializeDatabase();
        $stmt = $db->prepare("UPDATE profile SET followers = ?, following = ?, updated_at = CURRENT_TIMESTAMP WHERE username = ?");
        $stmt->execute([$followers, $following, 'zu_na_ed_26']);
        return true;
    } catch (PDOException $e) {
        return false;
    }
}

// Route Handling
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$endpoint = basename($path);

switch ($endpoint) {
    case 'profile':
        echo json_encode(getProfile());
        break;

    case 'contact':
        echo submitContact();
        break;

    case 'projects':
        echo json_encode(getProjects());
        break;

    case 'profile-stats':
        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            $data = json_decode(file_get_contents('php://input'), true);
            $success = updateProfileStats($data['followers'] ?? 0, $data['following'] ?? 0);
            echo json_encode(['success' => $success]);
        }
        break;

    default:
        http_response_code(404);
        echo json_encode(['error' => 'Endpoint not found']);
        break;
}
?>
