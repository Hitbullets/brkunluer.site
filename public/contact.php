<?php
declare(strict_types=1);

// Hostinger web hosting contact endpoint. No credentials or message storage.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body): void {
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, ['success' => false]);
}
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (!in_array($origin, ['https://brkunluer.site', 'https://www.brkunluer.site'], true)
    || ($_SERVER['HTTP_X_REQUESTED_WITH'] ?? '') !== 'XMLHttpRequest'
    || strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
    respond(403, ['success' => false]);
}
if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 16384) {
    respond(413, ['success' => false]);
}
$raw = file_get_contents('php://input', false, null, 0, 16385);
if ($raw === false || strlen($raw) > 16384) {
    respond(413, ['success' => false]);
}
$data = json_decode($raw, true);
if (!is_array($data)) {
    respond(400, ['success' => false]);
}
foreach (['name', 'email', 'subject', 'message'] as $field) {
    if (!isset($data[$field]) || !is_string($data[$field])) {
        respond(400, ['success' => false]);
    }
    $data[$field] = trim($data[$field]);
}
$name = $data['name'];
$email = $data['email'];
$subject = $data['subject'];
$message = $data['message'];
if (($data['honeypot'] ?? '') !== ''
    || $name === '' || strlen($name) > 400
    || $subject === '' || strlen($subject) > 800
    || $message === '' || strlen($message) > 8000
    || strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || preg_match('/[\r\n\x00]/', $name . $email . $subject)
    || preg_match('/\x00/', $message)) {
    respond(400, ['success' => false]);
}

// A locked, expiring counter contains only hashed addresses and timestamps.
$counterPath = sys_get_temp_dir() . '/brkunluer-contact-' . hash('sha256', __DIR__) . '.json';
$oldMask = umask(0077);
$counter = @fopen($counterPath, 'c+');
umask($oldMask);
if ($counter === false || !flock($counter, LOCK_EX)) {
    respond(503, ['success' => false]);
}
$now = time();
$state = json_decode(stream_get_contents($counter) ?: '{}', true);
$events = is_array($state['events'] ?? null) ? $state['events'] : [];
$events = array_values(array_filter($events, static function ($event) use ($now) {
    return is_array($event) && isset($event['time'], $event['client']) && $event['time'] > $now - 86400;
}));
$client = hash('sha256', $_SERVER['REMOTE_ADDR'] ?? 'unknown');
$recent = array_filter($events, static fn($event) => $event['time'] > $now - 60);
$clientRecent = array_filter($events, static fn($event) => $event['client'] === $client && $event['time'] > $now - 600);
if (count($events) >= 80 || count($recent) >= 8 || count($clientRecent) >= 3) {
    flock($counter, LOCK_UN);
    fclose($counter);
    header('Retry-After: 600');
    respond(429, ['success' => false]);
}
$events[] = ['time' => $now, 'client' => $client];
rewind($counter);
$encoded = json_encode(['events' => $events]);
if ($encoded === false || !ftruncate($counter, 0) || fwrite($counter, $encoded) !== strlen($encoded)) {
    flock($counter, LOCK_UN);
    fclose($counter);
    respond(503, ['success' => false]);
}
fflush($counter);
flock($counter, LOCK_UN);
fclose($counter);

// Encode UTF-8 subject in RFC 2047 words, splitting only at character boundaries.
$characters = preg_split('//u', '[brkunluer.site] ' . $subject, -1, PREG_SPLIT_NO_EMPTY);
if ($characters === false) {
    respond(400, ['success' => false]);
}
$words = [];
$part = '';
foreach ($characters as $character) {
    if (strlen($part . $character) > 42) {
        $words[] = '=?UTF-8?B?' . base64_encode($part) . '?=';
        $part = '';
    }
    $part .= $character;
}
if ($part !== '') {
    $words[] = '=?UTF-8?B?' . base64_encode($part) . '?=';
}
$mailSubject = implode("\r\n ", $words);
$headers = [
    'From' => 'brkunluer.site <mail@brkunluer.site>',
    'Reply-To' => $email,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'base64',
];
$body = "Gönderen: " . $name . " <" . $email . ">\nKonu: " . $subject . "\n\n" . $message;
$accepted = function_exists('mail') && @mail('mail@brkunluer.site', $mailSubject, chunk_split(base64_encode($body)), $headers);
respond($accepted ? 200 : 502, ['success' => $accepted]);
