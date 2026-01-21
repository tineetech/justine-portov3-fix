<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require '../vendor/autoload.php';
require '../app/Core/Router.php';
require '../app/Core/Response.php';
use App\Controllers\ImageController;

spl_autoload_register(function ($class) {
    $paths = [
        "../app/Controllers/$class.php",
        "../app/Services/$class.php",
    ];
    foreach ($paths as $path) {
        if (file_exists($path)) require $path;
    }
});

$router = new Router();

// ROUTES
$router->get('/api/projects', 'ProjectController@index');
$router->post('/api/upload', 'UploadController@store');
$router->get('/api/image/{id}', function ($id) {
    (new ImageController())->show($id);
});

$router->dispatch();
