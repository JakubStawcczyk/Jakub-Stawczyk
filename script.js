// Lista gier wyświetlana na stronie
const games = [
  {
    title: "Minecraft",
    category: "SANDBOX / SURVIVAL",
    description: "Buduj, odkrywaj i twórz własne światy. Tutaj ogranicza Cię właściwie tylko wyobraźnia.",
    number: "01",
    icon: "▦"
  },
  {
    title: "Cyberpunk 2077",
    category: "RPG / SCI-FI",
    description: "Neonowe Night City, trudne wybory i historia, która zostaje w głowie na długo.",
    number: "02",
    icon: "⌁"
  },
  {
    title: "The Witcher 3",
    category: "RPG / FANTASY",
    description: "Wyrusz w podróż po klimatycznym świecie pełnym potworów, sekretów i ciekawych postaci.",
    number: "03",
    icon: "⚔"
  },
  {
    title: "Rocket League",
    category: "SPORT / AKCJA",
    description: "Piłka nożna, ale zamiast zawodników są samochody z rakietowym napędem. Proste? Niekoniecznie!",
    number: "04",
    icon: "◎"
  },
  {
    title: "Stardew Valley",
    category: "INDIE / RELAKS",
    description: "Zamień codzienny pośpiech na spokojne życie na farmie, poznawanie sąsiadów i łowienie ryb.",
    number: "05",
    icon: "❋"
  },
  {
    title: "Hollow Knight",
    category: "INDIE / PRZYGODA",
    description: "Pięknie narysowany, tajemniczy świat podziemi i wymagająca przygoda dla cierpliwych.",
    number: "06",
    icon: "◇"
  }
];

// Ciekawostki i hasła — jedna z nich jest losowana po odświeżeniu strony
const dailyQuotes = [
  "Creeper z Minecrafta powstał przez przypadek podczas pracy nad modelem świni.",
  "W grach czasem najciekawsza jest droga do celu, a nie samo zwycięstwo.",
  "Pierwsze wersje gier wideo powstawały już w latach 50. XX wieku.",
  "Dobra gra potrafi opowiedzieć historię bez użycia ani jednego słowa.",
  "W Stardew Valley każdy dzień to nowa okazja, żeby rozwinąć swoją farmę."
];

// Wyświetlanie kart na podstawie tablicy powyżej
function displayGames() {
  const gameList = document.querySelector("#gameList");

  games.forEach((game) => {
    const card = document.createElement("article");
    card.className = "game-card";

    card.innerHTML = `
      <div class="card-top">
        <span class="card-number">${game.number} / 06</span>
        <span class="card-icon" aria-hidden="true">${game.icon}</span>
      </div>
      <p class="game-category">${game.category}</p>
      <h3>${game.title}</h3>
      <p class="game-description">${game.description}</p>
      <span class="card-line"></span>
    `;

    gameList.appendChild(card);
  });
}

// Losowa ciekawostka zmienia się przy każdym uruchomieniu strony
function displayRandomQuote() {
  const randomIndex = Math.floor(Math.random() * dailyQuotes.length);
  document.querySelector("#dailyQuote").textContent = dailyQuotes[randomIndex];
}

// Losowy, delikatny kolor tła sekcji powitalnej
function setRandomHeroColor() {
  const heroColors = ["#d9e7ff", "#f7dfd2", "#e7e1fa", "#dcebdc", "#f5e8bd"];
  const randomColor = heroColors[Math.floor(Math.random() * heroColors.length)];
  document.querySelector(".hero").style.setProperty("--hero-tint", randomColor);
}

// Obsługa formularza logowania
function handleLogin(event) {
  event.preventDefault();

  const usernameInput = document.querySelector("#username");
  const loginMessage = document.querySelector("#loginMessage");
  const username = usernameInput.value.trim();

  if (username === "") {
    loginMessage.textContent = "Wpisz swój login, żeby się zalogować.";
    loginMessage.className = "form-message error";
    usernameInput.focus();
    return;
  }

  loginMessage.textContent = `Witaj ${username}! Miło, że jesteś.`;
  loginMessage.className = "form-message success";
}

// Przełączanie jasnego i ciemnego motywu
function toggleTheme() {
  document.body.classList.toggle("dark-theme");
  const isDark = document.body.classList.contains("dark-theme");
  document.querySelector("#themeButton").innerHTML = isDark
    ? '<span aria-hidden="true">☀</span> Jasny motyw'
    : '<span aria-hidden="true">◐</span> Ciemny motyw';
}

// Uruchomienie funkcji po załadowaniu dokumentu
displayGames();
displayRandomQuote();
setRandomHeroColor();

document.querySelector("#loginForm").addEventListener("submit", handleLogin);
document.querySelector("#themeButton").addEventListener("click", toggleTheme);
