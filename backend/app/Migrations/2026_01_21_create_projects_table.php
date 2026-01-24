<?php

use App\Core\Migration;

class CreateProjectsTable extends Migration
{
    public function up()
    {
        $this->db->exec("
            CREATE TABLE IF NOT EXISTS projects (
                id INT AUTO_INCREMENT PRIMARY KEY,
                category VARCHAR(255),
                title VARCHAR(150),
                description TEXT,
                image VARCHAR(255),
                link VARCHAR(255),
                likes INT(225),
                status VARCHAR(255),
                pinned boolean,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ");
    }

    public function down()
    {
        $this->db->exec("DROP TABLE IF EXISTS projects");
    }
}
