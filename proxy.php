<?php
header('Content-Type: application/json; charset=utf-8');

function respond($status, $payload)
{
    http_response_code($status);
    echo json_encode($payload);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, ['error' => 'Use POST to send an AI request.']);
}

$input = file_get_contents('php://input');
$request = json_decode($input, true);
if (!is_array($request) || !isset($request['messages']) || !is_array($request['messages'])) {
    respond(400, ['error' => 'The request must contain a messages array.']);
}

// Load project-local settings for the built-in PHP server. Environment variables take precedence.
$localEnvPath = __DIR__ . DIRECTORY_SEPARATOR . '.env';
if (is_file($localEnvPath) && is_readable($localEnvPath)) {
    $localEnv = parse_ini_file($localEnvPath, false, INI_SCANNER_RAW);
    if (is_array($localEnv)) {
        foreach ($localEnv as $name => $value) {
            if (is_string($name) && is_string($value) && getenv($name) === false) {
                putenv($name . '=' . $value);
            }
        }
    }
}

$geminiKey = getenv('GEMINI_API_KEY');
$groqKey = getenv('GROQ_API_KEY');
$provider = ($geminiKey !== false && trim($geminiKey) !== '') ? 'gemini' : 'groq';
$apiKey = $provider === 'gemini' ? trim($geminiKey) : ($groqKey === false ? '' : trim($groqKey));

if ($apiKey === '') {
    respond(500, ['error' => 'AI service is not configured. Set GEMINI_API_KEY for Google Gemini.']);
}

$messages = [];
foreach ($request['messages'] as $message) {
    if (!is_array($message) || !isset($message['role'], $message['content']) ||
        !is_string($message['role']) || !is_string($message['content'])) {
        respond(400, ['error' => 'Each message must have a string role and content.']);
    }

    $messages[] = $message;
}

if ($provider === 'gemini') {
    $model = getenv('GEMINI_MODEL');
    $model = $model === false || trim($model) === '' ? 'gemini-3.5-flash-lite' : trim($model);
    if (!preg_match('/^[A-Za-z0-9._-]+$/', $model)) {
        respond(500, ['error' => 'GEMINI_MODEL contains unsupported characters.']);
    }

    $systemInstructions = [];
    $contents = [];
    foreach ($messages as $message) {
        if ($message['role'] === 'system') {
            $systemInstructions[] = ['text' => $message['content']];
            continue;
        }
        if ($message['role'] !== 'user' && $message['role'] !== 'assistant') {
            respond(400, ['error' => 'Message roles must be system, user, or assistant.']);
        }

        $contents[] = [
            'role' => $message['role'] === 'assistant' ? 'model' : 'user',
            'parts' => [['text' => $message['content']]]
        ];
    }

    if (count($contents) === 0) {
        respond(400, ['error' => 'At least one user or assistant message is required.']);
    }

    $payload = ['contents' => $contents];
    if (count($systemInstructions) > 0) {
        $payload['systemInstruction'] = ['parts' => $systemInstructions];
    }

    $generationConfig = [];
    if (isset($request['temperature']) && is_numeric($request['temperature'])) {
        $generationConfig['temperature'] = max(0, min(2, (float) $request['temperature']));
    }
    if (isset($request['max_tokens']) && is_numeric($request['max_tokens'])) {
        $generationConfig['maxOutputTokens'] = max(1, min(8192, (int) $request['max_tokens']));
    }
    if (count($generationConfig) > 0) {
        $payload['generationConfig'] = $generationConfig;
    }

    $url = 'https://generativelanguage.googleapis.com/v1beta/models/' . $model . ':generateContent';
    $requestBody = json_encode($payload);
    $headers = [
        'Content-Type: application/json',
        'x-goog-api-key: ' . $apiKey
    ];
} else {
    $model = getenv('GROQ_MODEL');
    $model = $model === false || trim($model) === '' ? 'openai/gpt-oss-120b' : trim($model);
    $groqRequest = $request;
    $groqRequest['model'] = $model;
    $url = 'https://api.groq.com/openai/v1/chat/completions';
    $requestBody = json_encode($groqRequest);
    $headers = [
        'Content-Type: application/json',
        'Authorization: Bearer ' . $apiKey
    ];
}

$ch = curl_init($url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, $requestBody);
curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 10);
curl_setopt($ch, CURLOPT_TIMEOUT, 60);
if (PHP_OS_FAMILY === 'Windows' && defined('CURLSSLOPT_NATIVE_CA')) {
    curl_setopt($ch, CURLOPT_SSL_OPTIONS, CURLSSLOPT_NATIVE_CA);
}

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_error($ch);

if ($response === false) {
    respond(502, ['error' => 'Could not connect to the AI provider: ' . $curlError]);
}

if ($provider === 'gemini') {
    $providerResponse = json_decode($response, true);
    if ($httpCode < 200 || $httpCode >= 300) {
        if (isset($providerResponse['error']['message']) && is_string($providerResponse['error']['message'])) {
            $errorMessage = $providerResponse['error']['message'];
        } else {
            $errorMessage = trim(strip_tags($response));
            if ($errorMessage === '') {
                $errorMessage = 'Google Gemini returned an error.';
            } else {
                $errorMessage = substr($errorMessage, 0, 300);
            }
        }
        respond($httpCode, ['error' => $errorMessage]);
    }

    $parts = isset($providerResponse['candidates'][0]['content']['parts'])
        ? $providerResponse['candidates'][0]['content']['parts']
        : [];
    $text = '';
    foreach ($parts as $part) {
        if (isset($part['text']) && is_string($part['text'])) {
            $text .= $part['text'];
        }
    }
    if ($text === '') {
        respond(502, ['error' => 'Google Gemini returned an empty response.']);
    }

    respond(200, ['choices' => [['message' => ['content' => $text]]]]);
}

http_response_code($httpCode);
echo $response;
?>