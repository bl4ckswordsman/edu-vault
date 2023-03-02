<?php
include_once("classes/Guestbook.class.php");

// get form data
$name = $_POST["name"];
$message = $_POST["message"];

// create new guestbook object with form data
$gb = new Guestbook($name, $message);

// add post to file
$gb->add("/~user/writeable/DT100G/L4_1/guests.data");

// redirect to index page
header("Location: /~user/dt100g/labb4/L4_1/index.php");
exit();
?>