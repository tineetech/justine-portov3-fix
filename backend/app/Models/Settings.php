<?php

namespace App\Models;

use App\Core\Model;

class Settings extends Model
{
    protected string $table = 'settings';
    
    public function findByKey($key)
    {
        $stmt = $this->db->prepare("SELECT * FROM settings WHERE key_name = ?");
        $stmt->execute([$key]);
        return $stmt->fetch(\PDO::FETCH_ASSOC);
    }
}
