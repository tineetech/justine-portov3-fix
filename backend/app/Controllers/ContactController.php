<?php

namespace App\Controllers;

use App\Models\Settings;

class ContactController
{
    public function index()
    {
        $data = (new Settings())->all();
        echo json_encode(['data' => $data]);
    }

    public function show($id)
    {
        $data = (new Settings())->find($id);
        echo json_encode(['data' => $data]);
    }

    public function store()
    {
        $payload = json_decode(file_get_contents('php://input'), true);

        $api_key = 'HYi1c7FVutaznZF998Ah6j72xYXllK';
        // $api_key = 'XOna6MoPyOms2YYGLtsyO9NzcWuMab';
        $fullname = $payload['fullname'] ?? '';
        // $number    = '6287774487198';
        // $sender    = '6289526333265';
        $sender    = '6287774487198';
        $number    = '6289526333265';
        // $number    = '6285143490822';
        $email    = $payload['email'] ?? '';
        $message  = $payload['message'] ?? '';

        if (!$fullname || !$email || !$message) {
            http_response_code(400);
            echo json_encode(['message' => 'All fields required']);
            return;
        }

        // Format pesan WA
        $waMessage = "📩 *Contact Message*\n\n"
            . "👤 Name: {$fullname}\n"
            . "📧 Email: {$email}\n"
            . "💬 Message:\n{$message}";

        $postData = [
            "api_key"  => $api_key, 
            "sender"  => $sender, 
            "number"  => $number, // GANTI dengan nomor tujuan
            "message" => $waMessage
        ];

        $ch = curl_init("https://mpwa.cibunarhiap.id/send-message");

        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($postData));
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            "Content-Type: application/json"
        ]);

        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

        curl_close($ch);

        if ($httpCode !== 200) {
            http_response_code(500);
            echo json_encode([
                'message' => 'Failed sending WhatsApp',
                'wa_response' => $response
            ]);
            return;
        }

        echo json_encode([
            'message' => 'Contact sent successfully',
            'wa_response' => json_decode($response, true)
        ]);
    }


    public function update($id)
    {
        $payload = json_decode(file_get_contents('php://input'), true);

        (new Settings())->update($id, [
            'key_name'     => $payload['key_name'],
            'value_fill'     => $payload['value_fill'],
        ]);

        echo json_encode(['message' => 'Experience updated']);
    }

    public function destroy($id)
    {
        (new Settings())->delete($id);
        echo json_encode(['message' => 'Experience deleted']);
    }
}
