<?php

namespace App\Controllers;

use App\Models\Settings;

class SettingController
{
    public function index()
    {
        $data = (new Settings())->all();
        echo json_encode(['data' => $data]);
    }

    public function show($id)
    {
        $data = (new Settings())->find($id);
        echo json_encode(['data' => $data]);
    }

    public function store()
    {
        $payload = json_decode(file_get_contents('php://input'), true);

        $id = (new Settings())->create([
            'key_name'     => $payload['key_name'],
            'value_fill'     => $payload['value_fill'],
        ]);

        echo json_encode([
            'message' => 'Experience created',
            'id' => $id
        ]);
    }

    public function update($id)
    {
        $payload = json_decode(file_get_contents('php://input'), true);

        (new Settings())->update($id, [
            'key_name'     => $payload['key_name'],
            'value_fill'     => $payload['value_fill'],
        ]);

        echo json_encode(['message' => 'Experience updated']);
    }

    public function destroy($id)
    {
        (new Settings())->delete($id);
        echo json_encode(['message' => 'Experience deleted']);
    }
}
