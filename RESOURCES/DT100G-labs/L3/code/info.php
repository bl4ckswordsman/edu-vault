<?php
session_start();
if ($_SESSION["valid_user"] != session_id()) {
    header("Location: login.php");
    exit;
}

if (isset($_REQUEST["leave"])) {
    unset($_SESSION["valid_user"]);
    session_destroy();
    header("Location: login.php");
    exit;
}
$page_title = "Information";
include("includes/header.php");
include("includes/user_info.php"); ?>
    <body>
    <?php display_info(); ?>
    </body>
<?php
include("includes/logout.php");
include("includes/footer.php");
