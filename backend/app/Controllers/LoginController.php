<?php

namespace App\Controllers;

use App\Models\Users;
use App\Services\JWT;

class LoginController
{
    public function login()
    {
        header('Content-Type: application/json');

        $input = json_decode(file_get_contents("php://input"), true);

        if (!isset($input['email']) || !isset($input['password'])) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Email dan password wajib diisi'
            ]);
            return;
        }

        $email = trim($input['email']);
        $password = $input['password'];

        $userModel = new Users();
        $user = $userModel->findByEmail($email);

        if (!$user) {
            http_response_code(401);
            echo json_encode([
                'success' => false,
                'message' => 'Email tidak ditemukan'
            ]);
            return;
        }

        // Jika password di-hash
        if (!password_verify($password, $user['password'])) {
            http_response_code(401);
            echo json_encode([
                'success' => false,
                'message' => 'Password salah'
            ]);
            return;
        }

        // buat token
        $token = JWT::generate([
            "id" => $user['id'],
            "email" => $user['email']
        ]);

        echo json_encode([
            'success' => true,
            'message' => 'Login berhasil',
            'token' => $token,
            'data' => [
                'id' => $user['id'],
                'username' => $user['username'],
                'email' => $user['email']
            ]
        ]);
    }


    public function me()
    {
        header('Content-Type: application/json');

        $headers = getallheaders();

        if (!isset($headers['Authorization'])) {
            http_response_code(401);
            echo json_encode([
                "success" => false,
                "message" => "Token tidak ditemukan"
            ]);
            return;
        }

        $token = str_replace("Bearer ", "", $headers['Authorization']);

        $payload = JWT::verify($token);

        if (!$payload) {
            http_response_code(401);
            echo json_encode([
                "success" => false,
                "message" => "Token tidak valid"
            ]);
            return;
        }

        echo json_encode([
            "success" => true,
            "user" => $payload
        ]);
    }
}
