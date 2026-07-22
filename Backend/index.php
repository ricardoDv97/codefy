<?php
// Habilitar CORS para permitir la comunicación con el frontend
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

// Respuesta rápida para peticiones OPTIONS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Cargar autoloader de Composer
require_once __DIR__ . '/../vendor/autoload.php';

use Backend\Controllers\AuthController;
use Backend\Controllers\ProjectController;
use Backend\Controllers\ServiceController;
use Backend\Models\Message;

$route = $_GET['route'] ?? '';
$method = $_SERVER['REQUEST_METHOD'];

// Capturar datos de entrada
$inputData = json_decode(file_get_contents("php://input"), true) ?? [];
$requestData = array_merge($inputData, $_POST);

try {
    $response = null;

    switch ($route) {
        
        // AUTENTICACIÓN
        case 'login':
            if ($method === 'POST') {
                $auth = new AuthController();
                $response = $auth->login($requestData);
            }
            break;

        // PORTAFOLIO / PROYECTOS
        case 'portfolio':
        case 'projects':
        case 'projects/create':
            $controller = new ProjectController();
            if ($method === 'GET') {
                $response = $controller->getAll();
            } elseif ($method === 'POST') {
                $response = $controller->create($requestData, $_FILES);
            }
            break;

        // SERVICIOS
        case 'services':
        case 'services/create':
            $controller = new ServiceController();
            if ($method === 'GET') {
                $response = $controller->getAll();
            } elseif ($method === 'POST') {
                $response = $controller->create($requestData, $_FILES);
            }
            break;

        // MENSAJES DE CONTACTO
        case 'contact':
        case 'messages':
            $messageModel = new Message();
            if ($method === 'GET') {
                $response = $messageModel->getAll();
            } elseif ($method === 'POST') {
                $res = $messageModel->save($requestData);
                $response = ['status' => $res ? 'success' : 'error'];
            }
            break;

        // ELIMINACIÓN DE REGISTROS
        case 'delete-service':
            $serviceModel = new \Backend\Models\Service();
            $response = ['status' => $serviceModel->delete($requestData['id'] ?? null) ? 'success' : 'error'];
            break;

        case 'delete-project':
            $projectModel = new \Backend\Models\Project();
            $response = ['status' => $projectModel->delete($requestData['id'] ?? null) ? 'success' : 'error'];
            break;
            
        case 'delete-message':
            $messageModel = new Message();
            $response = ['status' => $messageModel->delete($requestData['id'] ?? null) ? 'success' : 'error'];
            break;

        default:
            http_response_code(404);
            header('Content-Type: application/json; charset=utf-8');
            echo json_encode([
                "status" => "error",
                "message" => "Ruta no encontrada",
                "ruta_recibida" => $route
            ], JSON_UNESCAPED_UNICODE);
            exit();
    }

    if ($response !== null) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($response, JSON_UNESCAPED_UNICODE);
        exit();
    }

} catch (\Throwable $e) {
    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode([
        "status" => "error",
        "message" => "Error interno en el servidor",
        "error_details" => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}
