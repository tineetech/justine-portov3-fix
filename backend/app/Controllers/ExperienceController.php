<?php

namespace App\Controllers;

use App\Models\Experiences;

class ExperienceController
{
    public function index()
    {
        $data = (new Experiences())->all();
        echo json_encode(['data' => $data]);
    }

    public function show($id)
    {
        $data = (new Experiences())->find($id);
        echo json_encode(['data' => $data]);
    }

    public function store()
    {
        $payload = json_decode(file_get_contents('php://input'), true);

        $id = (new Experiences())->create([
            'job_name'     => $payload['job_name'],
            'job_location' => $payload['job_location'],
            'description'  => $payload['description'],
            'start_date'   => $payload['start_date'],
            'end_date'     => $payload['end_date'] ?? null,
        ]);

        echo json_encode([
            'message' => 'Experience created',
            'id' => $id
        ]);
    }

    public function update($id)
    {
        $payload = json_decode(file_get_contents('php://input'), true);

        (new Experiences())->update($id, [
            'job_name'     => $payload['job_name'],
            'job_location' => $payload['job_location'],
            'description'  => $payload['description'],
            'start_date'   => $payload['start_date'],
            'end_date'     => $payload['end_date'] ?? null,
        ]);

        echo json_encode(['message' => 'Experience updated']);
    }

    public function destroy($id)
    {
        (new Experiences())->delete($id);
        echo json_encode(['message' => 'Experience deleted']);
    }
}
