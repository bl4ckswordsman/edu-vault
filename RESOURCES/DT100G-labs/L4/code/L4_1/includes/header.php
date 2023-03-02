<?php include("includes/config.php");
spl_autoload_register(function ($class) {
    include 'classes/' . $class . '.class.php';
});
?>
<!DOCTYPE html>
<html lang="sv">
<head>
    <title><?= $site_title . $divider . $page_title; ?></title>
    <meta charset="utf-8">
    <link rel="stylesheet" href="CSS/style.css" type="text/css">
</head>
<body>
<header id="mainheader">
    <h1>Visitors</h1>
</header>
<div id="container">
    <section id="leftcontent">