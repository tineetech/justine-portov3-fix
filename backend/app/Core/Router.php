<?php

class Router
{
    private array $routes = [];

    public function get($path, $handler)
    {
        $this->routes['GET'][$path] = $handler;
    }

    public function post($path, $handler)
    {
        $this->routes['POST'][$path] = $handler;
    }

    public function dispatch()
    {
        $method = $_SERVER['REQUEST_METHOD'];
        $uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

        foreach ($this->routes[$method] ?? [] as $route => $handler) {
            $pattern = "#^" . preg_replace('/\{(\w+)\}/', '([^/]+)', $route) . "$#";

            if (preg_match($pattern, $uri, $matches)) {
                array_shift($matches);
                [$controller, $action] = explode('@', $handler);
                return (new $controller)->$action(...$matches);
            }
        }

        http_response_code(404);
        echo json_encode(['message' => 'Endpoint not found']);
    }
}
