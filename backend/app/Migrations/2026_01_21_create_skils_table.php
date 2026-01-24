<?php

use App\Core\Migration;

class CreateSkilsTable extends Migration
{
    public function up()
    {
        $this->db->exec("
            CREATE TABLE IF NOT EXISTS skils (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255),
                percentage INT(255),
                status VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ");
    }

    public function down()
    {
        $this->db->exec("DROP TABLE IF EXISTS projects");
    }
}
