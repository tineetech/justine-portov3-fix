<?php

use Google\Client;
use Google\Service\Drive;
use Google\Service\Drive\DriveFile;

class GoogleDriveService
{
    private Drive $drive;
    private string $folderId;

    public function __construct()
    {
        $config = require __DIR__ . '/../Config/google.php';

        $client = new Client();
        $client->setAuthConfig($config['credentials']);
        $client->addScope(Drive::DRIVE);

        $this->drive = new Drive($client);
        $this->folderId = $config['folder_id'];
    }

    public function upload($file)
    {
        $driveFile = new DriveFile([
            'name' => $file['name'],
            'parents' => [$this->folderId],
        ]);

        $content = file_get_contents($file['tmp_name']);

        $result = $this->drive->files->create($driveFile, [
            'data' => $content,
            'mimeType' => $file['type'],
            'uploadType' => 'multipart',
            'fields' => 'id,name'
        ]);

        return $result;
    }

    public function getPublicUrl($fileId)
    {
        // jadikan public
        $this->drive->permissions->create(
            $fileId,
            new \Google\Service\Drive\Permission([
                'type' => 'anyone',
                'role' => 'reader'
            ])
        );

        return "https://drive.google.com/uc?id={$fileId}";
    }
}
