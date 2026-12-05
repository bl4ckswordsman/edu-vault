<?php
$servername = getenv('DB_HOST') ?: 'localhost';
$username   = getenv('DB_USER') ?: 'YOUR_DB_USER';
$password   = getenv('DB_PASS') ?: 'YOUR_DB_PASSWORD';
$dbname     = getenv('DB_NAME') ?: 'YOUR_DB_NAME';
$options    = [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION];
?>
