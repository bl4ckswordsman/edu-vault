<?php
spl_autoload_register(function ($class) {
    include '../classes/' . $class . '.class.php';
});

// get id of post to be deleted
$id = $_GET["id"];

// delete post from database
include ("dbconfig.php");
$pdo = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password);
Guestbook::delete($pdo, $id);

// redirect to index page
header("Location: ../index.php");
exit();
?>