<?php
function display_info(){
    $date = date("Y-m-d H:i:s");
    $ip = $_SERVER['REMOTE_ADDR'];
    $path = $_SERVER['SCRIPT_FILENAME'];
    $user_agent = $_SERVER['HTTP_USER_AGENT'];
    $day_of_week = date('l');

    echo "<ul>";
    echo "<li>Datum/klockslag: $date";
    if ($day_of_week == 'Friday') {
        echo " - Äntligen fredag! </li>";
    } else {
        echo "</li>";
    }
    echo "<li>Din IP-adress: $ip</li>";
    echo "<li>Sökväg/filnamn: $path</li>";
    echo "<li>User agent-sträng: $user_agent</li>";
    echo "</ul>";
}
