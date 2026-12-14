<?php

use Dotenv\Dotenv;
use GuzzleHttp\Client;

require_once __DIR__ . '/vendor/autoload.php';

$dotenv = Dotenv::createImmutable(__DIR__ . '/.secrets');
$dotenv->load();

$token = $_ENV['VASTTRAFIK_ACCESS_TOKEN'];

$client = new Client();


$lines = [
    '1' => '9011014500100000',
    '3' => '9011014500300000',
    '5' => '9011014500500000',
    '17' => '9011014501700000',
    '76' => '9011014507600000'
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

$traffic[$line] = json_decode($body, true);
}


header('Content-Type: application/json');

echo json_encode($traffic, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);