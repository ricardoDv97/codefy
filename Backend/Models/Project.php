<?php
namespace Backend\Models;
use Config\Database;
use PDO;

class Project {
    private $db;
    private $table = 'proyectos_portfolio';

    public function __construct() {
        // CORREGIDO: "Config" con C mayúscula para coincidir con el Namespace
        $this->db = (new \Config\Database())->getConnection();
    }

    public function getAll() {
        $query = "SELECT id, 
                         nombre_proyecto AS nombre, 
                         descripcion_corta AS descripcion, 
                         tecnologias_usadas AS tecnologias, 
                         imagen_url 
                  FROM $this->table 
                  ORDER BY id DESC";
        return $this->db->query($query)->fetchAll(PDO::FETCH_ASSOC);
    }

    public function create($data) {
        $query = "INSERT INTO $this->table (nombre_proyecto, descripcion_corta, tecnologias_usadas, imagen_url) 
                  VALUES (:nom, :desc, :tech, :img)";
        return $this->db->prepare($query)->execute([
            ':nom' => $data['nombre'], 
            ':desc' => $data['descripcion'],
            ':tech' => $data['tecnologias'], 
            ':img' => $data['imagen_url']
        ]);
    }

    public function update($id, $data) {
        $query = "UPDATE $this->table 
                  SET nombre_proyecto = :nom, 
                      descripcion_corta = :desc, 
                      tecnologias_usadas = :tech, 
                      imagen_url = :img 
                  WHERE id = :id";
        return $this->db->prepare($query)->execute([
            ':nom' => $data['nombre'], 
            ':desc' => $data['descripcion'],
            ':tech' => $data['tecnologias'], 
            ':img' => $data['imagen_url'], 
            ':id' => $id
        ]);
    }

    public function delete($id) {
        return $this->db->prepare("DELETE FROM $this->table WHERE id = :id")->execute([':id' => $id]);
    }
}
