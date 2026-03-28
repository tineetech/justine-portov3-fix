<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");
require '../vendor/autoload.php';
require '../app/Core/Router.php';
require '../app/Core/Response.php';
use App\Controllers\ImageController;
use App\Controllers\ProjectController;
use App\Controllers\LoginController;
use App\Controllers\ContactController;
use App\Controllers\UploadController;

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}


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

// auth 
$router->post('/api/login', fn() => (new LoginController())->login());
$router->get('/api/auth/me', fn() => (new LoginController())->me());

// educations
$router->get('/api/educations', 'EducationController@index');
$router->get('/api/educations/{id}', 'EducationController@show');
$router->post('/api/educations', 'EducationController@store');
$router->put('/api/educations/{id}', 'EducationController@update');
$router->delete('/api/educations/{id}', 'EducationController@destroy');

// experiences
$router->get('/api/experiences', 'ExperienceController@index');
$router->get('/api/experiences/{id}', 'ExperienceController@show');
$router->post('/api/experiences', 'ExperienceController@store');
$router->put('/api/experiences/{id}', 'ExperienceController@update');
$router->delete('/api/experiences/{id}', 'ExperienceController@destroy');

// skils
$router->get('/api/skils', 'SkillsController@index');
$router->get('/api/skils/{id}', 'SkillsController@show');
$router->post('/api/skils', 'SkillsController@store');
$router->put('/api/skils/{id}', 'SkillsController@update');
$router->delete('/api/skils/{id}', 'SkillsController@destroy');

// projects
$router->get('/api/projects', 'ProjectController@index');
$router->get('/api/projects/{id}', 'ProjectController@show');
$router->post('/api/projects', 'ProjectController@store');
$router->post('/api/projects/like/{id}', 'ProjectController@like');
$router->post('/api/projects/{id}', 'ProjectController@update');
$router->delete('/api/projects/{id}', 'ProjectController@destroy');

// settings
$router->get('/api/settings', 'SettingController@index');
$router->get('/api/settings/{id}', 'SettingController@show');
$router->post('/api/settings', 'SettingController@store');
$router->put('/api/settings/{id}', 'SettingController@update');
$router->delete('/api/settings/{id}', 'SettingController@destroy');

$router->post('/api/contact/send', 'ContactController@store');

$router->post('/api/upload', 'UploadController@store');
$router->post('/api/upload-image', 'UploadController@uploadImage');
$router->get('/api/image/{id}', function ($id) {
    (new ImageController())->show($id);
});

$router->dispatch();
