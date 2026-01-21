<?php 

require_once __DIR__ . '/Response.php';

class Controller
{
    protected function success($data = [], $message = 'success')
    {
        Response::json([
            'success' => true,
            'message' => $message,
            'data' => $data
        ]);
    }

    protected function error($message = 'error', $status = 400)
    {
        Response::json([
            'success' => false,
            'message' => $message
        ], $status);
    }
}


?>