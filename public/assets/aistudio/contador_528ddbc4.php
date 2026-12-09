<?php
// Contador de visitas e visitantes online — Massinga Guest House
// Guarda os dados em contador-dados.json (mesma pasta). Requer PHP (cPanel/Hostinger).
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$ficheiro = __DIR__ . '/contador-dados.json';
$janela = 60; // segundos para considerar um visitante "online"

$sid = isset($_GET['sid']) ? preg_replace('/[^a-zA-Z0-9]/', '', $_GET['sid']) : '';
$novo = isset($_GET['novo']) && $_GET['novo'] === '1';
if ($sid === '' || strlen($sid) > 40) { http_response_code(400); echo '{"erro":1}'; exit; }

$fp = fopen($ficheiro, 'c+');
if (!$fp) { http_response_code(500); echo '{"erro":1}'; exit; }
flock($fp, LOCK_EX);
$dados = json_decode(stream_get_contents($fp), true);
if (!is_array($dados)) { $dados = ['total' => 0, 'online' => []]; }

$agora = time();
foreach ($dados['online'] as $k => $t) {
  if ($agora - $t > $janela) unset($dados['online'][$k]);
}
$dados['online'][$sid] = $agora;
if ($novo) $dados['total']++;

ftruncate($fp, 0);
rewind($fp);
fwrite($fp, json_encode($dados));
fflush($fp);
flock($fp, LOCK_UN);
fclose($fp);

echo json_encode(['total' => $dados['total'], 'online' => count($dados['online'])]);
