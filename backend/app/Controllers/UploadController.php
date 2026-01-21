<?php

use App\Services\CloudinaryService;

class UploadController
{
    public function store()
    {
        if (!isset($_FILES['file'])) {
            http_response_code(400);
            echo json_encode(['error' => 'No file uploaded']);
            return;
        }

        $service = new CloudinaryService();
        $result = $service->upload($_FILES['file']);

        echo json_encode([
            'success' => true,
            'data' => $result
        ]);
    }
}
