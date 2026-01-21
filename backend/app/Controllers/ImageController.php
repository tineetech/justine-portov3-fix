<?php

namespace App\Controllers;

use App\Services\CloudinaryService;

class ImageController
{
    private CloudinaryService $cloudinary;

    public function __construct()
    {
        $this->cloudinary = new CloudinaryService();
    }

    public function show($publicId)
    {
        // decode karena biasanya ada "/" dan "%"
        $publicId = urldecode($publicId);

        // generate secure cloudinary url
        $imageUrl = $this->cloudinary->getImageUrl($publicId);

        if (!$imageUrl) {
            http_response_code(404);
            echo 'Image not found';
            return;
        }

        // ambil image dari cloudinary
        $imageData = file_get_contents($imageUrl);

        if ($imageData === false) {
            http_response_code(500);
            echo 'Failed load image';
            return;
        }

        // deteksi mime type
        $finfo = new \finfo(FILEINFO_MIME_TYPE);
        $mime = $finfo->buffer($imageData);

        header("Content-Type: {$mime}");
        header("Cache-Control: public, max-age=86400");

        echo $imageData;
    }
}
