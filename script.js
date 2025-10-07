let score = 0, time = 60, timer;
let firstCard = null, lock = false, matched = 0;

const emojis = ["🍎","🍌","🍇","🍉","🍓","🍒",
                "🍍","🥝","🥑","🍆","🌶️","🥕",
                "🍔","🍕","🍟","🍩","🍪","🍫"];

function startGame(pairs) {
  score = matched = 0; time = 60;
  updateHUD();

  let cards = shuffle(emojis.slice(0, pairs).flatMap(e => [e, e]));
  const board = document.getElementById("game-board");
  board.innerHTML = "";

  const columns = Math.ceil(Math.sqrt(cards.length));
  board.style.gridTemplateColumns = `repeat(${columns}, 100px)`;

  cards.forEach(symbol => {
    let card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="front">❓</div>
      <div class="back">${symbol}</div>`;
    card.onclick = () => flipCard(card, symbol);
    board.appendChild(card);
  });

  clearInterval(timer);
  timer = setInterval(() => {
    document.getElementById("time").textContent = --time;
    if (time <= 0) {
      playSound("lose-sound");
      endGame(" Hết giờ!");
    }
  }, 1000);
}

function flipCard(card, symbol) {
  playSound("flip-sound");

  if (lock || card.classList.contains("flipped")) return;
  card.classList.add("flipped");

  if (!firstCard) return firstCard = { card, symbol };

  lock = true;
  if (firstCard.symbol === symbol) {
    setTimeout(() => {
      firstCard.card.style.visibility = card.style.visibility = "hidden";
      score += 100; matched++; updateHUD();

      if (matched * 2 === document.querySelectorAll(".card").length) {
        playSound("win-sound");
        endGame(" Bạn đã thắng!");
      }

      resetTurn();
    }, 400);
  } else {
    setTimeout(() => {
      firstCard.card.classList.remove("flipped");
      card.classList.remove("flipped");
      resetTurn();
    }, 800);
  }
}

function resetTurn() { firstCard = null; lock = false; }

function updateHUD() {
  document.getElementById("score").textContent = score;
  document.getElementById("time").textContent = time;
}

function endGame(msg) {
  clearInterval(timer);
  alert(msg);
}

function playSound(id) {
  const sound = document.getElementById(id);
  if (sound) {
    sound.currentTime = 0;
    sound.volume = 0.8;
    sound.play().catch(() => {});
  }
}

function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}
