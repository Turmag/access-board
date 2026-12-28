<?php
class CommonController {
    public static function getServices(): void {
        checkBearerToken();

        $file = __DIR__ . '/../../files/services.json';
        $json = is_file($file) && is_readable($file) ? file_get_contents($file) : false;
        $services = $json === false ? [] : json_decode($json);
        if (!is_array($services)) {
            $services = [];
        }

        echo json_encode([
            'services' => $services,
            'categories' => getCategories($services),
        ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    }
}