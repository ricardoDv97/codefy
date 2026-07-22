<?php
namespace Backend\Controllers;
use Backend\Models\Project;

class ProjectController {
    
    public function getAll() {
        return (new Project())->getAll();
    }

    public function create($data, $files) {
        $id = $data['id'] ?? null;
        $projectModel = new Project();
        
        $imgName = $data['existing_image'] ?? null;
        if (isset($files['imagen']) && $files['imagen']['error'] === UPLOAD_ERR_OK) {
            $uploadDir = __DIR__ . "/../../public/uploads/portfolio/";
            if (!is_dir($uploadDir)) mkdir($uploadDir, 0777, true);
            
            $imgName = "uploads/portfolio/" . time() . "_" . $files['imagen']['name'];
            move_uploaded_file($files['imagen']['tmp_name'], __DIR__ . "/../../public/" . $imgName);
        }

        $insertData = [
            'nombre' => $data['nombre'] ?? '',
            'descripcion' => $data['descripcion'] ?? '',
            'tecnologias' => $data['tecnologias'] ?? '',
            'imagen_url' => $imgName
        ];

        $res = $id ? $projectModel->update($id, $insertData) : $projectModel->create($insertData);
        return ['status' => $res ? 'success' : 'error'];
    }
}