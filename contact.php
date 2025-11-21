<?php
header('Content-Type: application/json');

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = strip_tags(trim($_POST["name"]));
    $age = strip_tags(trim($_POST["age"]));
    $message = strip_tags(trim($_POST["message"]));

    if (empty($name) OR empty($message)) {
        http_response_code(400);
        echo json_encode(["message" => "Uzupełnij pola."]);
        exit;
    }

    // TUTAJ WPISZ SWÓJ ADRES E-MAIL:
    $recipient = "twoj-email@gmail.com"; 
    
    $subject = "Nowa wiadomość od: $name (Przystanek Bajka)";
    $email_content = "Imię: $name\nWiek dziecka: $age\n\nWiadomość:\n$message";
    $headers = "From: Strona WWW <no-reply@przystanekbajka.pl>";

    if (mail($recipient, $subject, $email_content, $headers)) {
        http_response_code(200);
        echo json_encode(["message" => "OK"]);
    } else {
        http_response_code(500);
        echo json_encode(["message" => "Błąd serwera."]);
    }
} else {
    http_response_code(403);
}
?>