<?php
class Guestbook {
    private $name;
    private $message;
    private $datetime;
    private $id;

    // constructor
    public function __construct($name, $message, $datetime = null, $id = null) {
        $this->name = $name;
        $this->message = $message;
        $this->datetime = $datetime ? $datetime : date("Y-m-d H:i:s");
        $this->id = $id;
    }

    // getters
    public function getName() {
        return $this->name;
    }

    public function getMessage() {
        return $this->message;
    }

    public function getDatetime() {
        return $this->datetime;
    }

    public function getId() {
        return $this->id;
    }

    // methods

    public function createTable($pdo) {
        // check if the guestbook table exists
        $stmt = $pdo->query("SHOW TABLES LIKE 'guestbook'");
        if ($stmt->rowCount() == 0) {
            // create the guestbook table if it doesn't exist
            $sql = "CREATE TABLE guestbook (
                        id INT(11) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                        name VARCHAR(255) NOT NULL,
                        message TEXT NOT NULL,
                        datetime DATETIME NOT NULL
                    )";
            $pdo->exec($sql);
        }
    }

    public function add($pdo) {
        // create the guestbook table if it doesn't exist
        $this->createTable($pdo);

        $stmt = $pdo->prepare("INSERT INTO guestbook (name, message, datetime) VALUES (:name, :message, :datetime)");
        $stmt->bindParam(':name', $this->name);
        $stmt->bindParam(':message', $this->message);
        $stmt->bindParam(':datetime', $this->datetime);
        $stmt->execute();
    }

    public static function delete($pdo, $id) {
        $stmt = $pdo->prepare("DELETE FROM guestbook WHERE id=:id");
        $stmt->bindParam(':id', $id);
        $stmt->execute();
    }

    public static function read($pdo) {
        $stmt = $pdo->query("SELECT * FROM guestbook ORDER BY datetime DESC");
        $posts = array();
        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $posts[] = new Guestbook($row['name'], $row['message'], $row['datetime'], $row['id']);
        }
        return $posts;
    }
}