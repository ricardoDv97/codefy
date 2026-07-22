<?php
namespace Backend\Controllers;

use Config\Database;
use PDO;
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;
use Backend\Core\Request;

class AuthController {
    private $db;

    public function __construct() {
        // CORREGIDO: Instanciación limpia y absoluta con el namespace Config
        $this->db = (new \Config\Database())->getConnection();
    }

    /**
     * Inicio de sesión tradicional
     */
    public function login($data) {
        $email = trim($data['email'] ?? '');
        $passwordEnviada = trim($data['password'] ?? '');

        if (empty($email) || empty($passwordEnviada)) {
            return ['status' => 'error', 'message' => 'Email y contraseña son obligatorios'];
        }

        $query = "SELECT * FROM usuarios WHERE email = :email LIMIT 1";
        $stmt = $this->db->prepare($query);
        $stmt->bindParam(':email', $email);
        $stmt->execute();
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($user && password_verify($passwordEnviada, $user['password'])) {
            return [
                'status' => 'success',
                'user' => [
                    'id' => $user['id'],
                    'nombre' => $user['nombre'],
                    'email' => $user['email'],
                    'rol' => $user['rol']
                ]
            ];
        }
        return ['status' => 'error', 'message' => 'Credenciales incorrectas'];
    }

    // ... (Mantené el resto de tus métodos de recuperación de contraseña intactos como están en tu Word)


    /**
     * Registro de usuarios tradicional
     */
    public function register($data) {
        $nombre = Request::sanitize($data['nombre'] ?? '');
        $email = Request::sanitize($data['email'] ?? '');
        $passwordOriginal = trim($data['password'] ?? '');

        if (empty($nombre) || empty($email) || empty($passwordOriginal)) {
            return ['status' => 'error', 'message' => 'Todos los campos son obligatorios'];
        }

        // Comprobar disponibilidad de email
        $checkQuery = "SELECT id FROM usuarios WHERE email = :email LIMIT 1";
        $stmtCheck = $this->db->prepare($checkQuery);
        $stmtCheck->bindParam(':email', $email);
        $stmtCheck->execute();
        
        if ($stmtCheck->fetch()) {
            return ['status' => 'error', 'message' => 'El email ya está registrado'];
        }

        $passwordHash = password_hash($passwordOriginal, PASSWORD_BCRYPT);
        $query = "INSERT INTO usuarios (nombre, email, password, rol) VALUES (:nombre, :email, :password, 'cliente')";
        $stmt = $this->db->prepare($query);
        $stmt->bindParam(':nombre', $nombre);
        $stmt->bindParam(':email', $email);
        $stmt->bindParam(':password', $passwordHash);

        if ($stmt->execute()) {
            $this->sendWelcomeEmail($email, $nombre);
            return ['status' => 'success', 'message' => 'Usuario registrado con éxito'];
        }
        return ['status' => 'error', 'message' => 'No se pudo registrar el usuario'];
    }

    /**
     * Autenticación OAuth2 con Google
     */
    public function googleLogin($data) {
        $credential = $data['credential'] ?? '';
        if (empty($credential)) {
            return ['status' => 'error', 'message' => 'Token de Google no recibido'];
        }

        // Validación del ID Token mediante la API pública de Google de forma segura
        $url = "https://oauth2.googleapis.com/tokeninfo?id_token=" . urlencode($credential);
        $response = @file_get_contents($url);
        
        if ($response === FALSE) {
            return ['status' => 'error', 'message' => 'Token de Google inválido o vencido'];
        }

        $payload = json_decode($response, true);
        $email = Request::sanitize($payload['email'] ?? '');
        $nombre = Request::sanitize($payload['name'] ?? 'Usuario Google');

        if (empty($email)) {
            return ['status' => 'error', 'message' => 'No se pudo obtener el email desde Google'];
        }

        // Verificar si el usuario ya existe en nuestra base de datos
        $query = "SELECT * FROM usuarios WHERE email = :email LIMIT 1";
        $stmt = $this->db->prepare($query);
        $stmt->bindParam(':email', $email);
        $stmt->execute();
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($user) {
            return [
                'status' => 'success',
                'user' => [
                    'id' => $user['id'],
                    'nombre' => $user['nombre'],
                    'email' => $user['email'],
                    'rol' => $user['rol']
                ]
            ];
        } else {
            // Flujo tolerante: si se loguea con Google y no existe, se le registra automáticamente
            $passwordAleatoria = password_hash(bin2hex(random_bytes(16)), PASSWORD_BCRYPT);
            
            $insert = "INSERT INTO usuarios (nombre, email, password, rol) VALUES (:nombre, :email, :password, 'cliente')";
            $stmtInsert = $this->db->prepare($insert);
            $stmtInsert->bindParam(':nombre', $nombre);
            $stmtInsert->bindParam(':email', $email);
            $stmtInsert->bindParam(':password', $passwordAleatoria);
            
            if ($stmtInsert->execute()) {
                $newId = $this->db->lastInsertId();
                $this->sendWelcomeEmail($email, $nombre);
                return [
                    'status' => 'success',
                    'user' => [
                        'id' => $newId,
                        'nombre' => $nombre,
                        'email' => $email,
                        'rol' => 'cliente'
                    ]
                ];
            }
            return ['status' => 'error', 'message' => 'Error al crear la cuenta vinculada a Google'];
        }
    }

    /**
     * Solicitar token de recuperación de contraseña
     */
    public function requestPasswordReset($email) {
        $email = Request::sanitize($email);
        if (empty($email)) {
            return ['status' => 'error', 'message' => 'El correo electrónico es obligatorio'];
        }

        $query = "SELECT id, nombre FROM usuarios WHERE email = :email LIMIT 1";
        $stmt = $this->db->prepare($query);
        $stmt->bindParam(':email', $email);
        $stmt->execute();
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$user) {
            // Por seguridad, no revelamos si el email existe o no
            return ['status' => 'success', 'message' => 'Si el correo existe, se ha enviado un enlace de restablecimiento.'];
        }

        // Crear token criptográfico seguro de un solo uso y su expiración (1 hora)
        $token = bin2hex(random_bytes(32));
        $expires = date("Y-m-d H:i:s", strtotime("+1 hour"));

        $update = "UPDATE usuarios SET reset_token = :token, token_expires = :expires WHERE id = :id";
        $stmtUpdate = $this->db->prepare($update);
        $stmtUpdate->bindParam(':token', $token);
        $stmtUpdate->bindParam(':expires', $expires);
        $stmtUpdate->bindParam(':id', $user['id']);

        if ($stmtUpdate->execute()) {
            if ($this->sendResetEmail($email, $user['nombre'], $token)) {
                return ['status' => 'success', 'message' => 'Enlace de restablecimiento enviado con éxito. Revisá tu casilla.'];
            }
            return ['status' => 'error', 'message' => 'Error al enviar el correo SMTP de recuperación.'];
        }
        return ['status' => 'error', 'message' => 'No se pudo generar el token de seguridad.'];
    }

    /**
     * Confirmar y guardar la nueva contraseña usando el Token
     */
    public function resetPassword($token, $newPassword) {
        $token = trim($token);
        $newPassword = trim($newPassword);

        if (empty($token) || empty($newPassword)) {
            return ['status' => 'error', 'message' => 'Token y contraseña requeridos.'];
        }

        // Buscar token válido que no haya expirado aún
        $query = "SELECT id FROM usuarios WHERE reset_token = :token AND token_expires > NOW() LIMIT 1";
        $stmt = $this->db->prepare($query);
        $stmt->bindParam(':token', $token);
        $stmt->execute();
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$user) {
            return ['status' => 'error', 'message' => 'El token es inválido o ha expirado. Solicitá uno nuevo.'];
        }

        $passwordHash = password_hash($newPassword, PASSWORD_BCRYPT);
        
        // Actualizar contraseña y limpiar el token usado
        $update = "UPDATE usuarios SET password = :password, reset_token = NULL, token_expires = NULL WHERE id = :id";
        $stmtUpdate = $this->db->prepare($update);
        $stmtUpdate->bindParam(':password', $passwordHash);
        $stmtUpdate->bindParam(':id', $user['id']);

        if ($stmtUpdate->execute()) {
            return ['status' => 'success', 'message' => 'Tu contraseña se cambió correctamente. Ya podés iniciar sesión.'];
        }
        return ['status' => 'error', 'message' => 'No se pudo actualizar la contraseña.'];
    }

    /**
     * Enviar email SMTP con enlace de recuperación
     */
    private function sendResetEmail($email, $nombre, $token) {
        $mail = new PHPMailer(true);
        try {
            $mail->isSMTP();
            $mail->Host       = $_ENV['SMTP_HOST'] ?? 'smtp.gmail.com';
            $mail->SMTPAuth   = true;
            $mail->Username   = $_ENV['SMTP_USER'] ?? ''; 
            $mail->Password   = $_ENV['SMTP_PASS'] ?? ''; 
            $mail->SMTPSecure = PHPMailer::ENCRYPT_STARTTLS;
            $mail->Port       = $_ENV['SMTP_PORT'] ?? 587;
            $mail->CharSet    = 'UTF-8';

            $mail->setFrom($_ENV['SMTP_USER'] ?? 'no-reply@codefactory.com', 'Code Factory Solutions');
            $mail->addAddress($email, $nombre);

            // Redirección directa al puerto de desarrollo local de Vite
            $link = "http://localhost:5173/?view=reset-password&token=" . $token;

            $mail->isHTML(true);
            $mail->Subject = 'Restablecer Contraseña - C<>defy';
            
            // Un diseño profesional oscuro a tono con C<>defy
            $mail->Body = "
                <div style='background-color:#0B0F1A; padding:30px; font-family:sans-serif; color:#F3F4F6; text-align:center;'>
                    <h2 style='color:#3B82F6;'>C<>defy Solutions</h2>
                    <p style='font-size:16px;'>Hola $nombre,</p>
                    <p>Recibimos una solicitud para restablecer la contraseña de tu cuenta corporativa.</p>
                    <p style='margin:25px 0;'>
                        <a href='$link' style='background-color:#2563EB; color:#ffffff; padding:12px 25px; border-radius:8px; text-decoration:none; font-weight:bold; display:inline-block;'>Restablecer mi Contraseña</a>
                    </p>
                    <p style='font-size:12px; color:#9CA3AF;'>Este enlace vencerá automáticamente en 1 hora.<br>Si vos no realizaste esta solicitud, podés ignorar este correo de forma segura.</p>
                </div>
            ";

            return $mail->send();
        } catch (Exception $e) {
            error_log("PHPMailer Error: " . $mail->ErrorInfo);
            return false;
        }
    }

    /**
     * Enviar email SMTP de bienvenida corporativa
     */
    private function sendWelcomeEmail($email, $nombre) {
        $mail = new PHPMailer(true);
        try {
            $mail->isSMTP();
            $mail->Host       = $_ENV['SMTP_HOST'] ?? 'smtp.gmail.com';
            $mail->SMTPAuth   = true;
            $mail->Username   = $_ENV['SMTP_USER'] ?? '';
            $mail->Password   = $_ENV['SMTP_PASS'] ?? '';
            $mail->SMTPSecure = PHPMailer::ENCRYPT_STARTTLS;
            $mail->Port       = $_ENV['SMTP_PORT'] ?? 587;
            $mail->CharSet    = 'UTF-8';

            $mail->setFrom($_ENV['SMTP_USER'] ?? 'no-reply@codefactory.com', 'Code Factory Solutions');
            $mail->addAddress($email, $nombre);

            $mail->isHTML(true);
            $mail->Subject = '¡Bienvenido a la fábrica de software! - C<>defy';
            $mail->Body = "
                <div style='background-color:#0B0F1A; padding:30px; font-family:sans-serif; color:#F3F4F6; text-align:center;'>
                    <h2 style='color:#3B82F6;'>¡Hola, $nombre! 👋</h2>
                    <p style='font-size:16px;'>Te damos la bienvenida oficial a <strong>Code Factory Solutions (C<>defy)</strong>.</p>
                    <p>Tu cuenta se ha creado de manera exitosa. A partir de ahora vas a poder seguir de cerca el desarrollo de tus sistemas a medida, revisar presupuestos de aplicaciones web/e-commerce y gestionar tus canales de soporte.</p>
                    <br>
                    <p style='font-size:12px; color:#9CA3AF;'>Code Factory Solutions — Transformando ideas en código eficiente.</p>
                </div>
            ";

            return $mail->send();
        } catch (Exception $e) {
            error_log("PHPMailer Welcome Error: " . $mail->ErrorInfo);
            return false;
        }
    }
}