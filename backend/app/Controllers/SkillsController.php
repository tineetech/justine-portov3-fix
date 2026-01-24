<?php

namespace App\Controllers;

use App\Models\Skils;

class SkillsController
{
    private Skils $skil;

    public function __construct()
    {
        $this->skil = new Skils();
    }

    /* ===============================
       GET ALL
    =============================== */
    public function index()
    {
        $data = $this->skil->all();

        echo json_encode([
            'status' => 'success',
            'data' => $data
        ]);
    }

    /* ===============================
       GET BY ID
    =============================== */
    public function show($id)
    {
        $data = $this->skil->find($id);

        if (!$data) {
            http_response_code(404);
            echo json_encode(['error' => 'Data not found']);
            return;
        }

        echo json_encode([
            'status' => 'success',
            'data' => $data
        ]);
    }

    /* ===============================
       CREATE
    =============================== */
    public function store()
    {
        $input = json_decode(file_get_contents("php://input"), true);

        $id = $this->skil->create([
            'name'       => $input['name'] ?? null,
            'percentage' => $input['percentage'] ?? 0,
            'status'     => $input['status'] ?? 'active',
        ]);

        echo json_encode([
            'status' => 'success',
            'message' => 'Skill created',
            'id' => $id
        ]);
    }

    /* ===============================
       UPDATE
    =============================== */
    public function update($id)
    {
        $input = json_decode(file_get_contents("php://input"), true);

        $updated = $this->skil->update($id, [
            'name'       => $input['name'] ?? null,
            'percentage' => $input['percentage'] ?? 0,
            'status'     => $input['status'] ?? 'active',
        ]);

        echo json_encode([
            'status' => 'success',
            'message' => 'Skill updated'
        ]);
    }

    /* ===============================
       DELETE
    =============================== */
    public function destroy($id)
    {
        $this->skil->delete($id);

        echo json_encode([
            'status' => 'success',
            'message' => 'Skill deleted'
        ]);
    }
}
