<?php

class ProjectController
{
    public function index()
    {
        Response::json([
            [
                'id' => 1,
                'title' => 'Portfolio Website',
                'image' => 'https://drive.google.com/uc?id=xxx'
            ]
        ]);
    }
}
