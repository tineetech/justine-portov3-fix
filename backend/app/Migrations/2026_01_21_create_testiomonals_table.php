<?php

use App\Core\Migration;

class CreateTestiomonalsTable extends Migration
{
    public function up()
    {
        $this->db->exec("
            CREATE TABLE IF NOT EXISTS testiomonals (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(150),
                review TEXT,
                gender VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ");
    }

    public function down()
    {
        $this->db->exec("DROP TABLE IF EXISTS projects");
    }
}
