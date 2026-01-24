<?php

require_once __DIR__ . '/vendor/autoload.php';

use App\Core\Database;

$path = __DIR__ . '/app/Migrations/';
$files = scandir($path);

foreach ($files as $file) {
    if ($file === '.' || $file === '..') continue;

    require_once $path . $file;

    // mapping file → class
    $className = preg_replace('/^\d+_\d+_\d+_/', '', pathinfo($file, PATHINFO_FILENAME));
    $className = str_replace('_', '', ucwords($className, '_'));

    if (!class_exists($className)) {
        echo "Skipping {$file} (class {$className} not found)\n";
        continue;
    }

    $migration = new $className();
    $migration->up();

    echo "Migrated: {$className}\n";
}
