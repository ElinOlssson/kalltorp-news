<?php

use GuzzleHttp\Client;

require_once __DIR__ . '/vendor/autoload.php';
header('Content-Type: application/json');

try {
    $token = require __DIR__ . '/traffic-token.php';
    $client = new Client();

    $lines = [
        '1' => '9011014500100000',
        '3' => '9011014500300000',
        '5' => '9011014500500000',
        '17' => '9011014501700000'
    ];

    $traffic = [];

    foreach ($lines as $line => $gid) {

        $response = $client->request(
            'GET',
            "https://ext-api.vasttrafik.se/ts/v1/traffic-situations/line/$gid",
            [
                'headers' => [
                    'Authorization' => "Bearer $token",
                    'Accept' => 'application/json'
                ]
            ]
        );

        $body = $response->getBody()->getContents();

        $traffic[$line] = json_decode($body, true, 512, JSON_THROW_ON_ERROR);
    }




    echo json_encode($traffic, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
} catch (Throwable $error) {

    http_response_code(502);

    error_log("Kunde inte hämta trafikdata från Västtrafik.");

    echo json_encode([
        'error' => 'Det gick inte att hämta trafikinformationen'
    ]);
}
