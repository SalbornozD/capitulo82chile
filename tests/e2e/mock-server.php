<?php
// SOLO PARA PRUEBAS LOCALES (php -S). Sirve el sitio con una CSP estricta y simula /api/validar-miembro.php
// con datos ficticios. No es el backend real y nunca debe publicarse.
if (PHP_SAPI !== 'cli-server') { http_response_code(404); exit; }
$root = realpath(dirname(__DIR__, 2));
$log = getenv('VM_LOG') ?: sys_get_temp_dir() . '/vm-requests.log';
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
header("Content-Security-Policy: default-src 'self'; script-src 'self' https://www.googletagmanager.com; style-src 'self'; img-src 'self' data: https://www.googletagmanager.com https://*.google-analytics.com; font-src 'self'; connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.google.com; worker-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'");
if ($path === '/api/validar-miembro.php') {
  $raw = file_get_contents('php://input');
  file_put_contents($log, json_encode(['method'=>$_SERVER['REQUEST_METHOD'],'ct'=>$_SERVER['CONTENT_TYPE']??'','body'=>$raw])."\n", FILE_APPEND);
  $q = json_decode($raw, true)['consulta'] ?? '';
  $json = function($code, $data) { http_response_code($code); header('Content-Type: application/json; charset=utf-8'); echo json_encode($data, JSON_UNESCAPED_UNICODE); exit; };
  switch ($q) {
    case 'rate': http_response_code(429); header('Retry-After: 30'); header('Content-Type: text/html'); echo '<html><body>Error 1015 You are being rate limited</body></html>'; exit;
    case 'rate-nohdr': http_response_code(429); header('Content-Type: text/html'); echo '<html>rate</html>'; exit;
    case 'challenge': http_response_code(403); header('cf-mitigated: challenge'); header('Content-Type: text/html'); echo '<html>Just a moment...</html>'; exit;
    case 'bloqueo': http_response_code(403); header('Content-Type: text/html'); echo '<html>Attention Required! | Cloudflare</html>'; exit;
    case 'error': http_response_code(500); header('Content-Type: text/html'); echo 'Fatal'; exit;
    case 'malo': $json(400, ['success'=>false,'message'=>'La consulta es inválida.']);
    case 'html200': header('Content-Type: text/html'); echo '<html>challenge</html>'; exit;
    case 'lento': sleep(17); $json(200, ['success'=>true,'message'=>'ok','resultados'=>[]]);
    case 'nadie': $json(200, ['success'=>true,'message'=>'No se encontraron coincidencias.','resultados'=>[]]);
    case 'Juan': $json(200, ['success'=>true,'message'=>'Demasiadas coincidencias. Ingrese un nombre más específico.','resultados'=>[]]);
    case 'José': case '1': case '123456789012345678901234567890': $json(200, ['success'=>true,'message'=>'No se encontraron coincidencias.','resultados'=>[]]);
    case '123456': case 'Juan Pérez': $json(200, ['success'=>true,'message'=>'Consulta realizada.','resultados'=>[['numero'=>'123456','nombre'=>'Juan Pérez','estado'=>'Activo']]]);
    case 'Pérez': $json(200, ['success'=>true,'message'=>'Consulta realizada.','resultados'=>[
      ['numero'=>'123456','nombre'=>'Juan Pérez','estado'=>'Activo'],
      ['numero'=>'223344','nombre'=>'<img src=x onerror="window.__xss=1">María Pérez','estado'=>'Inactivo'],
      ['numero'=>'<script>window.__xss=2</script>','nombre'=>'Pedro Pérez Muñoz','estado'=>'<b onmouseover=alert(1)>Vitalicio</b>'],
      ['numero'=>999, 'nombre'=>null, 'estado'=>'ACTIVO'],
      'basura', null]]);
    case 'seisx': $r=[]; for($i=1;$i<=6;$i++) $r[]=['numero'=>(string)(100000+$i),'nombre'=>"Socio $i",'estado'=>'Activo']; $json(200, ['success'=>true,'message'=>'ok','resultados'=>$r]);
    default: $json(200, ['success'=>true,'message'=>'No se encontraron coincidencias.','resultados'=>[]]);
  }
}
$file = realpath($root . ($path === '/' ? '/index.html' : $path));
if ($file && str_starts_with($file, $root . '/') && !str_starts_with($file, $root . '/tests/') && is_file($file)) {
  $types = ['html'=>'text/html; charset=utf-8','css'=>'text/css','js'=>'text/javascript','webp'=>'image/webp','png'=>'image/png','woff2'=>'font/woff2','txt'=>'text/plain','xml'=>'application/xml'];
  header('Content-Type: '.($types[pathinfo($file, PATHINFO_EXTENSION)] ?? 'application/octet-stream'));
  readfile($file); exit;
}
http_response_code(404); echo 'not found';
