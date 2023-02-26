<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

session_start();

if(isset($_REQUEST["go"])){
    $anvandare = $_REQUEST["user"];
    $losen = $_REQUEST["pass"];
    if($anvandare == "test" && $losen == "123"){
        $_SESSION["valid_user"] = session_id();
        header("Location: index.php");
        exit();
    }
}
?>
<!DOCTYPE html>
<html lang="sv">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="/css/style.css" type="text/css">
    <title>Document</title>
</head>
<body>
<form id="formid" method="post" action="<?=$_SERVER['PHP_SELF'];?>">
    <div>
        <label for="user">Användare:</label>
        <input type="text" name="user" id="user" autocomplete="off" placeholder="Ange användarnamn" >
    </div>
    <div>
        <label for="pass">Lösenord:</label>
        <input type="password" name="pass" id="pass" placeholder="Ange lösenord" >
    </div>
    <input type="submit" name="go" id="go" >
</form>

<script>
    //
    // Create eventlistener for 'formid' submit to check for empty fields
    document.getElementById("formid").addEventListener("submit", (e) => {
        if(document.getElementById("user").value == "" || document.getElementById("pass").value == ""){
            e.preventDefault();
            return false;
        }
        return true;
    })
</script>
</body>
</html>