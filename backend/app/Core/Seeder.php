<?php

namespace App\Core;

use App\Core\Database;
use PDO;

abstract class Seeder
{
    protected PDO $db;

    public function __construct()
    {
        $this->db = Database::connect();
    }

    abstract public function run();
}
