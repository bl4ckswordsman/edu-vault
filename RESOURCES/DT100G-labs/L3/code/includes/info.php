<?php
session_start();
if($_SESSION["valid_user"] != session_id()){
    header("Location: ../login.php");
    exit;
}

if(isset($_REQUEST["leave"])){
    unset($_SESSION["valid_user"]);
    session_destroy();
    header("Location: ../login.php");
    exit;
}
include $_SERVER['DOCUMENT_ROOT'] . '/includes/header.php';
include $_SERVER['DOCUMENT_ROOT'] . '/includes/user_info.php'; ?>
    <body>
    <?php display_info(); ?>
    </body>
<?php
include("logout.php");
include("footer.php");
