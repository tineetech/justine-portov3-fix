<?php 

class App
{
    public function __construct()
    {
        $url = explode('/', trim($_GET['url'] ?? '', '/'));

        $controller = ucfirst($url[0] ?? 'upload') . 'Controller';
        $method = strtolower($_SERVER['REQUEST_METHOD']);

        require_once "../app/Controllers/$controller.php";
        $controllerInstance = new $controller;

        if (!method_exists($controllerInstance, $method)) {
            Response::json(['error' => 'Method not allowed'], 405);
        }

        $controllerInstance->$method();
    }
}
