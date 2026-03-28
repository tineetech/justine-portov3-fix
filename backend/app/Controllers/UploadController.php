<?php
namespace App\Controllers;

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
    public function uploadImage()
    {
        if (!isset($_FILES['image'])) {
            echo json_encode([
                "error" => "No file uploaded"
            ]);
            exit;
        }

        $file = $_FILES['image'];

        $uploadDir = __DIR__ . '/../../public/images/projects/';

        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0777, true);
        }

        $ext = pathinfo($file['name'], PATHINFO_EXTENSION);
        $filename = time() . "_" . rand(1000,9999) . "." . $ext;

        $targetPath = $uploadDir . $filename;

        if (move_uploaded_file($file['tmp_name'], $targetPath)) {

            $url = "/images/projects/" . $filename;

            echo json_encode([
                "url" => $url
            ]);

        } else {
            echo json_encode([
                "error" => "Upload failed"
            ]);
        }
    }
}
