<?php
require __DIR__ . '/JwtAuth.php';

$tokensConfig = [
    'jwt_secret' => getenv('ACCESS_BOARD_JWT_SECRET') ?: 'my-awesome-secret-key-for-access-board-project',
    'jwt_refresh_secret' => getenv('ACCESS_BOARD_REFRESH_SECRET') ?: 'my-awesome-secret-key-for-access-board-project-for-refresh',
    'access_token_ttl' => 3600,
    'refresh_token_ttl' => 1209600,
];

$savedPassword = getenv('ACCESS_BOARD_PASSWORD_MD5') ?: '098f6bcd4621d373cade4e832627b4f6';

function getCategories(array $items): array {
    $categories = [];
    foreach ($items as $item) {
        $category = $item->category ?? null;
        if (is_string($category) && $category !== '') {
            $categories[$category] = $category;
        }
    }

    return array_values($categories);
}

function getBearerToken() {
    $authHeader = $_SERVER['HTTP_AUTHORIZATION']
        ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION']
        ?? '';

    if ($authHeader === '') {
        $headers = function_exists('getallheaders')
            ? getallheaders()
            : [];

        foreach ($headers as $name => $value) {
            if (strcasecmp($name, 'Authorization') === 0) {
                $authHeader = $value;
                break;
            }
        }
    }

    if (preg_match('/^Bearer\s+(\S+)\s*$/i', trim($authHeader), $matches)) {
        return $matches[1];
    }

    return null;
}

function checkBearerToken() {
    $token = getBearerToken();

    if (!$token) {
        http_response_code(401);
        echo json_encode(['success' => false, 'title' => 'Access token не указан']);
        exit;
    }

    global $tokensConfig;

    $jwtAuth = new JwtAuth($tokensConfig);

    $validToken = $jwtAuth->validateAccessToken($token);
    if (!$validToken) {
        http_response_code(401);
        echo json_encode(['success' => false, 'title' => 'Неправильный или истёкший токен']);
        exit;
    }

    return $validToken;
}