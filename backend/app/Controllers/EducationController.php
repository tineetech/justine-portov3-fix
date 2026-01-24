<?php

namespace App\Controllers;

use App\Models\Educations;

class EducationController
{
    protected $education;

    public function __construct()
    {
        $this->education = new Educations();
    }

    /* =======================
     * GET /api/educations
     * ======================= */
    public function index()
    {
        echo json_encode([
            'data' => $this->education->all()
        ]);
    }

    /* =======================
     * GET /api/educations/{id}
     * ======================= */
    public function show($id)
    {
        $education = $this->education->find($id);

        if (!$education) {
            http_response_code(404);
            echo json_encode(['message' => 'Education not found']);
            return;
        }

        echo json_encode($education);
    }

    /* =======================
     * POST /api/educations
     * ======================= */
    public function store()
    {
        $data = json_decode(file_get_contents('php://input'), true);

        if (!$data) {
            http_response_code(400);
            echo json_encode(['message' => 'Invalid request body']);
            return;
        }

        $id = $this->education->create([
            'school_name' => $data['school_name'] ?? null,
            'description' => $data['description'] ?? null,
            'start_date'  => $data['start_date'] ?? null,
            'end_date'    => $data['end_date'] ?? null,
        ]);

        echo json_encode([
            'message' => 'Education created',
            'id' => $id
        ]);
    }

    /* =======================
     * PUT /api/educations/{id}
     * ======================= */
    public function update($id)
    {
        $data = json_decode(file_get_contents('php://input'), true);

        if (!$this->education->find($id)) {
            http_response_code(404);
            echo json_encode(['message' => 'Education not found']);
            return;
        }

        $this->education->update($id, [
            'school_name' => $data['school_name'] ?? null,
            'description' => $data['description'] ?? null,
            'start_date'  => $data['start_date'] ?? null,
            'end_date'    => $data['end_date'] ?? null,
        ]);

        echo json_encode([
            'message' => 'Education updated'
        ]);
    }

    /* =======================
     * DELETE /api/educations/{id}
     * ======================= */
    public function destroy($id)
    {
        if (!$this->education->find($id)) {
            http_response_code(404);
            echo json_encode(['message' => 'Education not found']);
            return;
        }

        $this->education->delete($id);

        echo json_encode([
            'message' => 'Education deleted'
        ]);
    }
}
