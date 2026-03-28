<?php

namespace App\Controllers;

use App\Models\Projects;

class ProjectController
{
    /* =========================
       GET ALL PROJECTS
    ========================== */
    public function index()
    {
        $projects = (new Projects())->all();

        echo json_encode([
            'success' => true,
            'data' => $projects
        ]);
    }

    /* =========================
       GET SINGLE PROJECT
    ========================== */
    public function show($id)
    {
        $project = (new Projects())->find($id);

        if (!$project) {
            http_response_code(404);
            echo json_encode(['success' => false, 'message' => 'Project not found']);
            return;
        }

        echo json_encode([
            'success' => true,
            'data' => $project
        ]);
    }

    /* =========================
       CREATE PROJECT
    ========================== */
    public function store()
    {
        $uploadDir = __DIR__ . '/../../public/images/projects/';
        $imagePaths = [];

        // buat folder kalau belum ada
        if (!file_exists($uploadDir)) {
            mkdir($uploadDir, 0777, true);
        }

        // upload multiple images
        if (isset($_FILES['image'])) {

            $files = $_FILES['image'];

            for ($i = 0; $i < count($files['name']); $i++) {

                if ($files['error'][$i] === 0) {

                    $tmpName = $files['tmp_name'][$i];
                    $ext = pathinfo($files['name'][$i], PATHINFO_EXTENSION);

                    // buat nama random
                    $fileName = uniqid('project_') . '.' . $ext;

                    $destination = $uploadDir . $fileName;

                    if (move_uploaded_file($tmpName, $destination)) {

                        // simpan path relatif untuk database
                        $imagePaths[] = "/images/projects/" . $fileName;
                    }
                }
            }
        }

        // gabung separator koma
        $images = implode(",", $imagePaths);

        $data = $_POST;

        $id = (new Projects())->create([
            'category' => $data['category'] ?? '',
            'title' => $data['title'] ?? '',
            'description' => $data['description'] ?? '',
            'image' => $images,
            'link' => $data['link'] ?? '',
            'link_github' => $data['link_github'] ?? '',
            'likes' => $data['likes'] ?? 0,
            'status' => $data['status'] ?? 'active',
            'cta_buatkansaya' => isset($data['cta_buatkansaya']) ? (int)$data['cta_buatkansaya'] : 0,
            'pinned' => isset($data['pinned']) ? (int)$data['pinned'] : 0,
        ]);

        echo json_encode([
            'success' => true,
            'message' => 'Project created',
            'id' => $id
        ]);
    }


    /* =========================
       UPDATE PROJECT
    ========================== */
    public function update($id)
    {
        $projectModel = new Projects();
        $existing = $projectModel->find($id);

        if (!$existing) {
            http_response_code(404);
            echo json_encode([
                'success' => false,
                'message' => 'Project not found'
            ]);
            return;
        }

        $uploadDir = __DIR__ . '/../../public/images/projects/';
        $existingImages = [];

        if (!empty($existing['image'])) {
            $existingImages = explode(",", $existing['image']);
        }

        // image yang masih dipakai dari frontend
        $keptImages = [];

        if (isset($_POST['existing_images']) && !empty($_POST['existing_images'])) {
            $keptImages = array_filter(explode(",", $_POST['existing_images']));
        }

        // =========================
        // HAPUS FILE YANG TIDAK DIPAKAI
        // =========================
        foreach ($existingImages as $img) {

            if (!in_array($img, $keptImages)) {

                $filePath = __DIR__ . '/../../public' . $img;

                if (file_exists($filePath)) {
                    unlink($filePath);
                }
            }
        }

        $imagePaths = $keptImages;

        // =========================
        // UPLOAD IMAGE BARU
        // =========================
        if (isset($_FILES['image'])) {

            $files = $_FILES['image'];

            for ($i = 0; $i < count($files['name']); $i++) {

                if ($files['error'][$i] === 0) {

                    $tmpName = $files['tmp_name'][$i];
                    $ext = pathinfo($files['name'][$i], PATHINFO_EXTENSION);

                    $allowed = ['jpg','jpeg','png','webp'];
                    if (!in_array(strtolower($ext), $allowed)) {
                        continue;
                    }

                    $fileName = uniqid('project_') . '.' . $ext;
                    $destination = $uploadDir . $fileName;

                    if (move_uploaded_file($tmpName, $destination)) {

                        $imagePaths[] = "/images/projects/" . $fileName;
                    }
                }
            }
        }

        // gabung jadi string
        $images = implode(",", $imagePaths);

        $data = $_POST;

        $projectModel->update($id, [
            'category' => $data['category'] ?? $existing['category'],
            'title' => $data['title'] ?? $existing['title'],
            'description' => $data['description'] ?? $existing['description'],
            'image' => $images,
            'link' => $data['link'] ?? $existing['link'],
            'link_github' => $data['link_github'] ?? $existing['link_github'],
            'likes' => $data['likes'] ?? $existing['likes'],
            'status' => $data['status'] ?? $existing['status'],
            'cta_buatkansaya' => isset($data['cta_buatkansaya'])
                ? (int)$data['cta_buatkansaya']
                : $existing['cta_buatkansaya'],
            'pinned' => isset($data['pinned'])
                ? (int)$data['pinned']
                : $existing['pinned'],
        ]);

        echo json_encode([
            'success' => true,
            'message' => 'Project updated'
        ]);
    }

    /* =========================
       LIKE PROJECT
    ========================== */
    public function like($id)
    {
        $projectModel = new Projects();
        $existing = $projectModel->find($id);

        if (!$existing) {
            http_response_code(404);
            echo json_encode(['success' => false, 'message' => 'Project not found']);
            return;
        }

        $projectModel->update($id, [
            'likes'       => $existing['likes'] + 1,
        ]);

        echo json_encode([
            'success' => true,
            'message' => 'Project updated'
        ]);
    }


    /* =========================
       DELETE PROJECT
    ========================== */
    public function delete($id)
    {
        (new Projects())->delete($id);

        echo json_encode([
            'success' => true,
            'message' => 'Project deleted'
        ]);
    }
}
