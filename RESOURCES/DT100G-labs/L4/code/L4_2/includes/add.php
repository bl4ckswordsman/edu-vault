<?php
spl_autoload_register(function ($class) {
    include '../classes/' . $class . '.class.php';
});
// get form data
$name = $_POST["name"];
$message = $_POST["message"];

// create new guestbook object with form data
$gb = new Guestbook($name, $message);

// add post to database
include ("dbconfig.php");
$pdo = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password);
$gb->add($pdo);

// redirect to index page
header("Location: ../index.php");
exit();