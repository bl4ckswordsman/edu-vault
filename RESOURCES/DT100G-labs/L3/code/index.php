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
$page_title = "Startsida";
include("includes/header.php");
?>

    <h2>Startsidan</h2>
    <p>Det här är startsidan.</p>
    <ol>
        <li>Har du tidigare erfarenhet av utveckling med PHP?<br>
            <em>Nej.</em></li>
        <li>Hur har du valt att strukturera upp dina filer och kataloger?<br>
            <em>Jag har inspirerats av guiden, med uppdelning i kataloger såsom "/includes".</em></li>
        <li>Har du följt guiden, eller skapat på egen hand?<br>
            <em>Jag följde främst guiden.</em></li>
        <li>Har du gjort några förbättringar eller vidareutvecklingar av guiden (om du följt denna)?<br>
            <em>Jag har ändrat lite text och lagt till fler element och filer.</em></li>
        <li>
            Vilken utvecklingsmiljö har du använt för uppgiften (Editor, webbserver etcetera)?<br>
            <em>Jag använder PhpStorm och XAMPP.</em>
        </li>
        <li>Har något varit svårt med denna uppgift?<br>
            <em>Hantering av sökvägar i flera olika filer och flera katalogsnivåer var lite klurigt.</em></li>
    </ol>


<?php
include("includes/logout.php");
include("includes/footer.php");