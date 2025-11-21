// baza.js - BAZA DANYCH ŻŁOBKA

const DANE_ZLOBA = {
    
    // WSPÓLNE DLA WSZYSTKICH
    "jadlospis_link": "https://example.com/menu.pdf",
    "zdjecia_link": "http://googleusercontent.com/photos...", 
    
    // OGŁOSZENIA (Wspólne)
    "ogloszenia": [
        "📅 14 lutego - Balik Walentynkowy!",
        "💸 Płatności do 10-tego dnia miesiąca.",
        "🤧 Prosimy o zgłaszanie nieobecności do 8:00."
    ],

    // KONFIGURACJA GRUP (Tutaj ustawiasz hasła i kamery)
    "grupy": {
        "misie": {
            "nazwa": "Misie 🐻",
            "haslo": "misie2025",  // Hasło dla rodziców Misiów
            "kamera_src": "https://www.youtube.com/embed/live_stream?channel=LINK_MISIE",
            "status": "online"
        },
        "smoki": {
            "nazwa": "Smoki 🦖",
            "haslo": "smoki2025", // Hasło dla rodziców Smoków
            "kamera_src": "https://www.youtube.com/embed/live_stream?channel=LINK_SMOKI",
            "status": "offline" // Np. kamera wyłączona
        },
        "krolewny": {
            "nazwa": "Królewny 👑",
            "haslo": "zamek2025", // Hasło dla starszaków
            "kamera_src": "https://www.youtube.com/embed/live_stream?channel=LINK_ZAMEK",
            "status": "online"
        }
    }
};