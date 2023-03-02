<?php
$page_title = "4.1";
include("includes/header.php"); ?>
<!-- index.html -->
<h1>Guestbook</h1>
<form id="messageform" action="includes/add.php" method="post">
    Name: <label for="name"></label><input type="text" id="name" name="name" required><br>
    Message: <label for="msg"></label><textarea id="msg" name="message" required></textarea><br>
    <input type="submit" value="Post">
</form>
<?php

$gb = new Guestbook("", "");
// read all posts from file
$posts = $gb->read("guests.data");

// loop through posts and display them with delete buttons
foreach ($posts as $index => $post) {
    ?>
    <div id="entries" >
        <p>Name: <?php echo htmlspecialchars($post->getName()); ?></p>
        <p>Message: <?php echo htmlspecialchars($post->getMessage()); ?></p>
        <p>Date/Time: <?php echo htmlspecialchars($post->getDatetime()); ?></p>
        <a href="delete.php?index=<?php echo urlencode($index); ?>">Delete</a>
    </div>
    <?php
}
include("includes/footer.php");
?>

