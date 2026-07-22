<?php
namespace Backend\Controllers;
use Backend\Models\Service;

class ServiceController {
    
    public function getAll() {
        $serviceModel = new Service();
        return $serviceModel->getAllActive();
    }

    public function create($data, $files) {
        $id = $data['id'] ?? null;
        $serviceModel = new Service();
        
        $imagenPath = $data['existing_image'] ?? null;

        if (isset($files['imagen']) && $files['imagen']['error'] === UPLOAD_ERR_OK) {
            $uploadDir = __DIR__ . '/../../public/uploads/services/';
            if (!is_dir($uploadDir)) mkdir($uploadDir, 0777, true);

            $fileName = time() . "_" . basename($files['imagen']['name']);
            if (move_uploaded_file($files['imagen']['tmp_name'], $uploadDir . $fileName)) {
                $imagenPath = "uploads/services/" . $fileName;
            }
        }

        $insertData = [
            'titulo' => $data['titulo'] ?? '',
            'descripcion' => $data['descripcion'] ?? '',
            'precio_base' => $data['precio_base'] ?? 0,
            'categoria' => $data['categoria'] ?? '',
            'imagen_url' => $imagenPath
        ];

        $result = $id ? $serviceModel->update($id, $insertData) : $serviceModel->create($insertData);
        return ['status' => $result ? 'success' : 'error'];
    }
}