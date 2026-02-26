<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $user = $_POST['user'] ?? '';
  $plan = $_POST['plan'] ?? 'unknown';

  if (!isset($_FILES['slip'])) {
    echo "❌ ไม่พบไฟล์สลิป";
    exit;
  }

  $file = $_FILES['slip'];
  $targetDir = "uploads/";
  if (!is_dir($targetDir)) mkdir($targetDir);

  $fileName = time() . "_" . basename($file['name']);
  $targetFile = $targetDir . $fileName;

  if (move_uploaded_file($file['tmp_name'], $targetFile)) {
    echo "✅ อัปโหลดสลิปสำเร็จ!";
  } else {
    echo "❌ เกิดข้อผิดพลาดในการอัปโหลด";
  }
}
?>
