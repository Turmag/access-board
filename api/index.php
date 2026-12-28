<?php
require_once 'functions.php';
require_once 'Router.php';
require_once 'controllers/AuthController.php';
require_once 'controllers/CommonController.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$params = [];
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $body = json_decode(file_get_contents('php://input'), true);
    $params = array_merge($_POST, is_array($body) ? $body : [], $_GET);
    unset($params['route']);
}

$router = new Router();

// INFO: Авторизация
$router->add('POST', '/authorize', [AuthController::class, 'authorize'], $params);
$router->add('POST', '/refresh', [AuthController::class, 'refresh'], $params);

// INFO: Общие методы
$router->add('GET', '/getServices', [CommonController::class, 'getServices'], $params);

$requestUri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$requestMethod = $_SERVER['REQUEST_METHOD'];
$router->dispatch($requestUri, $requestMethod);