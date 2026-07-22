<?php
namespace Backend\Models;

use Config\Database;
use PDO;

class Message {
    private $db;

    public function __construct() {
        // CORREGIDO: Usamos la barra invertida global con C mayúscula para asegurar el autoloader
        $this->db = (new \Config\Database())->getConnection();
    }

    // Guardar mensaje enviado desde el formulario de contacto
    public function save($data) {
        $query = "INSERT INTO mensajes (nombre_remitente, email_remitente, asunto, mensaje) 
                  VALUES (:nombre, :email, :asunto, :mensaje)";
        $stmt = $this->db->prepare($query);
        return $stmt->execute([
            ':nombre' => $data['nombre'] ?? null,
            ':email' => $data['email'] ?? null,
            ':asunto' => $data['asunto'] ?? null,
            ':mensaje' => $data['mensaje'] ?? null
        ]);
    }

    // Obtener todos los mensajes para el Admin Dashboard
    public function getAll() {
        $query = "SELECT * FROM mensajes ORDER BY created_at DESC";
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // NUEVO MÉTODO: Eliminación física del registro por su ID correspondiente
    public function delete($id) {
        if (!$id) {
            return false;
        }
        $query = "DELETE FROM mensajes WHERE id = :id";
        $stmt = $this->db->prepare($query);
        $stmt->bindParam(':id', $id, PDO::PARAM_INT);
        return $stmt->execute();
    }
}
