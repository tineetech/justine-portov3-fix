<?php

namespace App\Services;

class JWT
{
    private static $secret = "MY_SECRET_KEY_123";

    public static function generate($payload)
    {
        $header = base64_encode(json_encode([
            "alg" => "HS256",
            "typ" => "JWT"
        ]));

        // $payload['exp'] = time() + (60 * 60 * 24); // 1 hari
        $payload['exp'] = time() + (60 * 60 * 24 * 30); // 30 hari

        $payloadEncoded = base64_encode(json_encode($payload));

        $signature = hash_hmac(
            'sha256',
            $header . "." . $payloadEncoded,
            self::$secret,
            true
        );

        $signatureEncoded = base64_encode($signature);

        return $header . "." . $payloadEncoded . "." . $signatureEncoded;
    }

    public static function verify($token)
    {
        $parts = explode('.', $token);

        if (count($parts) !== 3) {
            return false;
        }

        [$header, $payload, $signature] = $parts;

        $validSignature = base64_encode(hash_hmac(
            'sha256',
            $header . "." . $payload,
            self::$secret,
            true
        ));

        if ($signature !== $validSignature) {
            return false;
        }

        $payloadData = json_decode(base64_decode($payload), true);

        if ($payloadData['exp'] < time()) {
            return false;
        }

        return $payloadData;
    }
}