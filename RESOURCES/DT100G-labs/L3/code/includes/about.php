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
include $_SERVER['DOCUMENT_ROOT'] . '/includes/header.php'; ?>
<h2>Om sidan</h2>
<p>Om sidan.</p>

<?php
include("logout.php");
include("footer.php");