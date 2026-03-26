<?php
class Router
{
    private array $routes = [];

    public function get(string $uri, $action)
    {
        $this->addRoute('GET', $uri, $action);
    }

    public function post(string $uri, $action)
    {
        $this->addRoute('POST', $uri, $action);
    }

    // ✅ TAMBAHKAN INI
    public function put(string $uri, $action)
    {
        $this->addRoute('PUT', $uri, $action);
    }

    // ✅ DAN INI
    public function delete(string $uri, $action)
    {
        $this->addRoute('DELETE', $uri, $action);
    }

    private function addRoute(string $method, string $uri, $action)
    {
        // /api/educations/{id} → regex
        $uri = preg_replace('#\{([\w]+)\}#', '([^/]+)', $uri);
        $uri = "#^{$uri}$#";

        $this->routes[] = [
            'method' => $method,
            'uri'    => $uri,
            'action' => $action
        ];
    }

    public function dispatch()
    {
        $requestUri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
        $requestMethod = $_SERVER['REQUEST_METHOD'];

        // 🧠 support PUT & DELETE via method override (optional tapi penting)
        if ($requestMethod === 'POST' && isset($_POST['_method'])) {
            $requestMethod = strtoupper($_POST['_method']);
        }

        foreach ($this->routes as $route) {
            if ($route['method'] !== $requestMethod) continue;

            if (preg_match($route['uri'], $requestUri, $matches)) {
                array_shift($matches);

                $action = $route['action'];

                if ($action instanceof Closure) {
                    return call_user_func_array($action, $matches);
                }

                if (is_string($action)) {
                    [$controller, $method] = explode('@', $action);
                    $controller = "App\\Controllers\\{$controller}";

                    return call_user_func_array(
                        [new $controller, $method],
                        $matches
                    );
                }
            }
        }

        http_response_code(404);
        echo json_encode(['error' => 'Route not found']);
    }
}
    