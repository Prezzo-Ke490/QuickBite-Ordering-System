<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $customerName = $_POST['customer-name'] ?? '';
    $phoneNumber = $_POST['phone-number'] ?? '';
    $email = $_POST['email'] ?? '';
    $foodItem = $_POST['food-item'] ?? '';
    $quantity = (int)($_POST['quantity'] ?? 0);
    $deliveryAddress = $_POST['delivery-address'] ?? '';
    $orderNotes = $_POST['order-notes'] ?? '';

    $prices = [
        'pizza' => 12.50,
        'burger' => 8.00,
        'pasta' => 10.50,
        'salad' => 7.00
    ];

    $unitPrice = $prices[$foodItem] ?? 0;
    $total = $quantity * $unitPrice;

    $safeName = htmlspecialchars($customerName, ENT_QUOTES, 'UTF-8');
    echo '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Order Confirmation | QuickBite</title><link rel="stylesheet" href="style.css"></head><body><main class="confirmation">';
    echo '<p class="eyebrow">QuickBite</p><h1>Order confirmed</h1>';
    echo '<p class="intro">Thanks, ' . $safeName . '. Your order has been received.</p>';
    echo '<section class="order-summary"><h2>Order summary</h2>';
    echo '<p><strong>Food item:</strong> ' . htmlspecialchars(ucfirst($foodItem), ENT_QUOTES, 'UTF-8') . '</p>';
    echo '<p><strong>Quantity:</strong> ' . $quantity . '</p>';
    echo '<p><strong>Delivery address:</strong> ' . htmlspecialchars($deliveryAddress, ENT_QUOTES, 'UTF-8') . '</p>';
    echo '<p><strong>Order notes:</strong> ' . (!empty($orderNotes) ? htmlspecialchars($orderNotes, ENT_QUOTES, 'UTF-8') : 'None') . '</p>';
    echo '<p><strong>Unit price:</strong> KSH ' . number_format($unitPrice, 2) . '</p><p class="total"><strong>Total:</strong> KSH ' . number_format($total, 2) . '</p></section>';
    echo '<a class="back-link" href="index.html">Place another order</a></main></body></html>';
} else {
    echo '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>QuickBite</title><link rel="stylesheet" href="style.css"></head><body><main><h1>No order submitted</h1><p class="intro">Please return to the order form to continue.</p><a class="back-link" href="index.html">Back to order form</a></main></body></html>';
}
?>
