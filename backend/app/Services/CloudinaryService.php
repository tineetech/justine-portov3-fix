<?php

namespace App\Services;

use Cloudinary\Cloudinary;
use Cloudinary\Transformation\Resize;

class CloudinaryService
{
    private $cloudinary;

    public function __construct()
    {
        $config = require __DIR__ . '/../../app/config/cloudinary.php';

        $this->cloudinary = new Cloudinary([
            'cloud' => [
                'cloud_name' => $config['cloud_name'],
                'api_key'    => $config['api_key'],
                'api_secret' => $config['api_secret'],
            ]
        ]);
    }

    
    public function getImageUrl(string $publicId): string
    {
        return $this->cloudinary->image($publicId)
            ->resize(Resize::scale()->width(800))
            ->toUrl();
    }

    public function upload($file)
    {
        $result = $this->cloudinary->uploadApi()->upload(
            $file['tmp_name'],
            [
                'folder' => 'portfolio_uploads',
                'resource_type' => 'auto'
            ]
        );

        return [
            'url' => $result['secure_url'],
            'public_id' => $result['public_id'],
            'type' => $result['resource_type']
        ];
    }
}
