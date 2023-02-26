<?php include $_SERVER['DOCUMENT_ROOT'] . '/includes/config.php';
include $_SERVER['DOCUMENT_ROOT'] . '/includes/sidebar.php';?>
<!DOCTYPE html>
<html lang="sv">
<head>
    <title><?= $site_title . $divider . $page_title; ?></title>
    <meta charset="utf-8">
    <link rel="stylesheet" href="/css/style.css" type="text/css">
</head>
<body>
<div id="container">
    <header id="mainheader">
        <h1>PHP Struktur</h1>
        <?php include $_SERVER['DOCUMENT_ROOT'] . '/includes/mainmenu.php'; ?>
    </header>

    <section id="leftcontent">