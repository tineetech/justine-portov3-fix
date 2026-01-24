<?php

use App\Core\Seeder;

class UserSeeder extends Seeder
{
    public function run()
    {
        $password = password_hash('adminjjk123', PASSWORD_BCRYPT);

        $this->db->exec("
            INSERT INTO users (username, email, password)
            VALUES 
            ('admin', 'admin@mail.com', '{$password}'),
            ('justine', 'justine@mail.com', '{$password}')
        ");
    }
}
