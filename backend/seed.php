<?php

require_once __DIR__ . '/vendor/autoload.php';

$path = __DIR__ . '/app/Seeders/';
$files = scandir($path);

foreach ($files as $file) {
    if (str_ends_with($file, '.php')) {
        require_once $path . $file;

        $class = pathinfo($file, PATHINFO_FILENAME);
        $seeder = new $class();
        $seeder->run();

        echo "Seeded: {$class}\n";
    }
}
