document.addEventListener("DOMContentLoaded", () => {
    
    const loginForm = document.getElementById("login-form");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const errorMessage = document.getElementById("error-message");

    // 1. Zamiast pojedynczych zmiennych, tworzymy "bazę" użytkowników
    // To jest Obiekt. Po lewej jest login (klucz), po prawej hasło (wartość).
    const users = {
        "fabian": "fabian123",
        "grek": "grekgrek1",
        "xforski": "xforski123",
        "user1": "jbh234b2dnbk213",
        "user2": "asd681g1312vbuy123",
        "user3": "sad6812bgu9123",
        "user4": "zxcvbnm12345",
        "admin": "adminpass333",     
        // Możesz dodać tu więcej użytkowników, np.
        // "nowyUser": "noweHaslo"
    };

    loginForm.addEventListener("submit", (event) => {
        event.preventDefault(); // Zatrzymujemy przeładowanie

        const username = usernameInput.value;
        const password = passwordInput.value;

        // 2. Logika sprawdzania
        
        // Sprawdzamy, czy użytkownik (username) istnieje w naszej bazie (users)
        // ORAZ czy hasło (password) zgadza się z hasłem w bazie (users[username])
        
        if (users[username] && users[username] === password) {
            // Sukces!
            alert("Logowanie pomyślne! Witaj, " + username);
            window.location.href = "dashboard.html"; 
        } else {
            // Błąd!
            errorMessage.textContent = "Nieprawidłowa nazwa użytkownika lub hasło.";
        }
    });

});
