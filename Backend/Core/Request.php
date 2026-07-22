<?php
namespace Backend\Core;

class Request {
    public static function all() {
        $data = $_POST;
        foreach ($data as $key => $value) {
            // Limpia etiquetas HTML y espacios peligrosos
            if (is_string($value)) {
                $data[$key] = htmlspecialchars(strip_tags(trim($value)), ENT_QUOTES, 'UTF-8');
            }
        }
        return $data;
    }

    public static function getFile($key) {
        return $_FILES[$key] ?? null;
    }
}