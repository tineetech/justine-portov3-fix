<?php

use App\Core\Migration;

class CreateExperiencesTable extends Migration
{
    public function up()
    {
        $this->db->exec("
            CREATE TABLE IF NOT EXISTS experiences (
                id INT AUTO_INCREMENT PRIMARY KEY,
                job_name VARCHAR(255),
                job_location VARCHAR(255),
                description TEXT,
                start_date DATE,
                end_date DATE NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ");
    }

    public function down()
    {
        $this->db->exec("DROP TABLE IF EXISTS projects");
    }
}
