const wheel = document.getElementById("wheel");
const spinBtn = document.getElementById("spinBtn");
const result = document.getElementById("result");

const prizes = [
  "🎉 Jackpot!",
  "🎁 Gift Card",
  "🍀 Try Again",
  "📦 Mystery Box",
  "💰 ₹500 Cash",
  "🙃 Better Luck!"
];

let spinning = false;

spinBtn.addEventListener("click", () => {
  if (spinning) return;

  spinning = true;
  result.textContent = "";

  const randomDeg = Math.floor(3600 + Math.random() * 360); // Random spin (10+ rounds)
  wheel.style.transform = `rotate(${randomDeg}deg)`;

  const normalizedDeg = randomDeg % 360;

  setTimeout(() => {
    const sector = Math.floor((normalizedDeg) / 60);
    const winningPrize = prizes[5 - sector]; // Reversed due to clockwise spin
    result.textContent = `You won: ${winningPrize}`;
    spinning = false;
  }, 5000);
});
