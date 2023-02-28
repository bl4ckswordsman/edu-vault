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
include("includes/header.php"); ?>
    <h2>Om sidan</h2>
    <p>Om sidan.</p>

<?php
include("includes/logout.php");
include("includes/footer.php");