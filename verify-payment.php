<?php
header("Content-Type: text/plain; charset=utf-8");

if (!file_exists("slip-list.json")) {
  echo "❌ ไม่พบไฟล์สลิป";
  exit;
}

$index = intval($_POST["index"]);
$action = $_POST["action"] ?? "";

$list = json_decode(file_get_contents("slip-list.json"), true);

if (!isset($list[$index])) {
  echo "❌ ไม่พบรายการ";
  exit;
}

if ($action === "approve") {
  $list[$index]["status"] = "approved";
  echo "✅ อนุมัติการชำระเงินเรียบร้อย";
} elseif ($action === "reject") {
  $list[$index]["status"] = "rejected";
  echo "❌ ปฏิเสธการชำระเงิน";
}

file_put_contents("slip-list.json", json_encode($list, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
?>
