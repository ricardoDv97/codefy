<?php
namespace Backend\Models;
use Config\Database;
use PDO;

class Service {
    private $db;
    private $table = 'servicios';

    public function __construct() {
        // CORREGIDO: "Config" con C mayúscula para coincidir con el Namespace
        $this->db = (new \Config\Database())->getConnection();
    }

    public function getAllActive() {
        $query = "SELECT * FROM " . $this->table . " WHERE activo = 1 ORDER BY id ASC";
        return $this->db->query($query)->fetchAll(PDO::FETCH_ASSOC);
    }

    public function create($data) {
        $query = "INSERT INTO " . $this->table . " (titulo, descripcion, precio_base, categoria, imagen_url) 
                  VALUES (:titulo, :descripcion, :precio, :cat, :img)";
        return $this->db->prepare($query)->execute([
            ':titulo' => $data['titulo'], 
            ':descripcion' => $data['descripcion'],
            ':precio' => $data['precio_base'], 
            ':cat' => $data['categoria'], 
            ':img' => $data['imagen_url']
        ]);
    }

    public function update($id, $data) {
        $query = "UPDATE " . $this->table . " 
                  SET titulo = :titulo, 
                      descripcion = :descripcion, 
                      precio_base = :precio, 
                      categoria = :cat, 
                      imagen_url = :img 
                  WHERE id = :id";
        return $this->db->prepare($query)->execute([
            ':titulo' => $data['titulo'], 
            ':descripcion' => $data['descripcion'],
            ':precio' => $data['precio_base'], 
            ':cat' => $data['categoria'], 
            ':img' => $data['imagen_url'], 
            ':id' => $id
        ]);
    }

    public function delete($id) {
        $query = "UPDATE " . $this->table . " SET activo = 0 WHERE id = :id";
        return $this->db->prepare($query)->execute([':id' => $id]);
    }
}
