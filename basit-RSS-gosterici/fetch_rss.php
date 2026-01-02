<?php
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $url = filter_input(INPUT_POST, 'url', FILTER_SANITIZE_URL);

    if (filter_var($url, FILTER_VALIDATE_URL) === false) {
        echo json_encode(['error' => 'Geçersiz URL']);
        exit;
    }

    $rss = @simplexml_load_file($url);

    if (!$rss) {
        echo json_encode(['error' => 'RSS verisi alınamadı']);
        exit;
    }

    $items = [];
    foreach ($rss->channel->item as $item) {
        $items[] = [
            'title' => (string) $item->title,
            'link'  => (string) $item->link,
        ];
    }

    echo json_encode($items);
    exit;
}
echo json_encode(['error' => 'Geçersiz istek']);
