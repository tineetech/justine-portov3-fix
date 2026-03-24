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
        $cloudinaryUrl = '';

        // Upload image jika ada
        if (isset($_FILES['image']) && $_FILES['image']['error'] === 0) {
            $service = new \App\Services\CloudinaryService();
            $uploadResult = $service->upload($_FILES['image']);

            // sesuaikan dengan response CloudinaryService kamu
            $cloudinaryUrl = $uploadResult['secure_url'] ?? '';
        }

        $data = $_POST; // karena multipart, bukan php://input lagi

        $id = (new Projects())->create([
            'category'    => $data['category'] ?? '',
            'title'       => $data['title'] ?? '',
            'description' => $data['description'] ?? '',
            'image'       => $cloudinaryUrl,
            'link'        => $data['link'] ?? '',
            'likes'       => $data['likes'] ?? 0,
            'status'      => $data['status'] ?? 'active',
            'pinned'      => isset($data['pinned']) ? (int)$data['pinned'] : 0,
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
            echo json_encode(['success' => false, 'message' => 'Project not found']);
            return;
        }

        $cloudinaryUrl = $existing['image'];

        // Kalau ada image baru
        if (isset($_FILES['image']) && $_FILES['image']['error'] === 0) {
            $service = new \App\Services\CloudinaryService();
            $uploadResult = $service->upload($_FILES['image']);

            $cloudinaryUrl = $uploadResult['secure_url'] ?? $existing['image'];
        }

        $data = $_POST;

        $projectModel->update($id, [
            'category'    => $data['category'] ?? $existing['category'],
            'title'       => $data['title'] ?? $existing['title'],
            'description' => $data['description'] ?? $existing['description'],
            'image'       => $cloudinaryUrl,
            'link'        => $data['link'] ?? $existing['link'],
            'likes'       => $data['likes'] ?? $existing['likes'],
            'status'      => $data['status'] ?? $existing['status'],
            'pinned'      => isset($data['pinned']) ? (int)$data['pinned'] : $existing['pinned'],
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
