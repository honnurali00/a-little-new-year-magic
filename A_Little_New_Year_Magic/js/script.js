const $ = (id) => document.getElementById(id);

const funnyWishes = [
  "May your 2027 bring you money, happiness, good health and the ability to wake up early without negotiating with your alarm clock. 😂",
  "May your problems be small, your Wi-Fi be strong and your food delivery arrive before your patience expires. 🍕",
  "New year, same you. But let's pretend we're organised for at least the first three days. 🥳",
  "May you achieve all your goals… especially the one where you stop saying 'just five more minutes'. 😴",
  "Wishing you 12 months of success, 52 weeks of laughter and 365 days without asking 'what should I eat?'",
  "May your bank balance grow faster than your list of screenshots you swear you'll look at later. 💸"
];
const predictions = [
  "Your 2027 will contain at least one “I'll sleep early” lie.",
  "A surprise is coming. It might be a parcel you forgot you ordered.",
  "You will become more organised. Your camera roll disagrees.",
  "Big things are coming. First, please find where you kept your keys.",
  "Your lucky number is 7. Your snooze count is still under investigation."
];
const resolutions = [
  "Drink more water. And stop opening the fridge like new food will appear.",
  "Save money… unless there's a really cute little treat.",
  "Reply to messages before they become historical documents.",
  "Sleep early. (We admire your optimism.)",
  "Be more organised. Start by naming those 47 screenshots."
];
const notes = [
  "You deserve good things. Yes, even if your room is a mess. 💗",
  "A slow day is still a day you showed up. Be proud of yourself. ✨",
  "Your people are lucky to have you. Don't forget that. 🌷",
  "You don't need to have it all figured out. Keep going, little star. ⭐",
  "May you find reasons to laugh in the most ordinary moments. 💕"
];
let currentWish = funnyWishes[0];

function getName(value, fallback) {
  return value.trim() || fallback;
}
function updateCard() {
  const sender = $("senderName").value.trim();
  const receiver = getName($("receiverName").value, "Everyone");
  const custom = $("wishMessage").value.trim();
  $("previewTo").textContent = `To: ${receiver} 💗`;
  $("previewMessage").textContent = custom || currentWish;
  $("previewFrom").textContent = sender ? `With love, ${sender} ✨` : "With good vibes ✨";
}
function buildWishText() {
  const sender = $("senderName").value.trim();
  const receiver = getName($("receiverName").value, "Everyone");
  const message = $("wishMessage").value.trim() || currentWish;
  return `🎉 HAPPY NEW YEAR 2027! 🎉\n\nDear ${receiver},\n${message}\n\n${sender ? `With love, ${sender}` : "With good vibes"} ✨\n\nMake your own wish at ${window.location.href.split("#")[0]}`;
}
function announce(message) {
  $("shareFeedback").textContent = message;
}
function generateWish() {
  const next = funnyWishes[Math.floor(Math.random() * funnyWishes.length)];
  currentWish = next;
  $("wishMessage").value = "";
  // Restore a personalised greeting when someone opens a shared wish link.
const sharedParams = new URLSearchParams(window.location.search);
if (sharedParams.has("to") || sharedParams.has("msg") || sharedParams.has("from")) {
  $("senderName").value = sharedParams.get("from") || "";
  $("receiverName").value = sharedParams.get("to") || "Everyone";
  $("wishMessage").value = sharedParams.get("msg") || "";
  if (sharedParams.has("msg")) currentWish = sharedParams.get("msg");
}
updateCard();
  $("wishCard").classList.remove("card-pop");
  void $("wishCard").offsetWidth;
  $("wishCard").classList.add("card-pop");
  burstConfetti();
}
$("generateBtn").addEventListener("click", generateWish);
["senderName", "receiverName", "wishMessage"].forEach(id => $(id).addEventListener("input", updateCard));
$("whatsappBtn").addEventListener("click", () => {
  const url = "https://wa.me/?text=" + encodeURIComponent(buildWishText());
  window.open(url, "_blank", "noopener,noreferrer");
  announce("Your personalised greeting link is ready to share! 💗");
});
$("copyBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(buildWishText());
    announce("Copied! Now paste it anywhere. ✨");
  } catch {
    announce("Clipboard access isn't available here. Select and copy the wish from the preview.");
  }
});
$("predictionBtn").addEventListener("click", () => $("predictionText").textContent = predictions[Math.floor(Math.random() * predictions.length)]);
$("resolutionBtn").addEventListener("click", () => $("resolutionText").textContent = resolutions[Math.floor(Math.random() * resolutions.length)]);
$("secretBtn").addEventListener("click", () => $("secretText").textContent = notes[Math.floor(Math.random() * notes.length)]);

function addAmbientSparkles() {
  const field = document.querySelector(".sparkle-field");
  const symbols = ["✦", "✧", "·"];
  for (let i = 0; i < 22; i++) {
    const s = document.createElement("span");
    s.className = "floating-sparkle";
    s.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    s.style.left = `${Math.random() * 100}%`;
    s.style.animationDuration = `${18 + Math.random() * 22}s`;
    s.style.animationDelay = `${-Math.random() * 35}s`;
    s.style.fontSize = `${8 + Math.random() * 13}px`;
    field.appendChild(s);
  }
}
addAmbientSparkles();

const canvas = $("confettiCanvas");
const ctx = canvas.getContext("2d");
let confetti = [];
let confettiFrame = null;
function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();
function burstConfetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#eaa4c8", "#b9a1ed", "#f4c9a6", "#fff", "#d8b8e8"];
  for (let i = 0; i < 85; i++) {
    confetti.push({ x: window.innerWidth / 2, y: window.innerHeight * .48,
      vx: (Math.random() - .5) * 9, vy: (Math.random() - 1.3) * 9,
      size: 3 + Math.random() * 5, life: 70 + Math.random() * 30,
      color: colors[Math.floor(Math.random() * colors.length)], spin: Math.random() * 6 });
  }
  if (!confettiFrame) animateConfetti();
}
function animateConfetti() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  confetti = confetti.filter(p => p.life > 0);
  confetti.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += .13; p.life--; p.spin += .12;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.spin); ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.7); ctx.restore();
  });
  if (confetti.length) confettiFrame = requestAnimationFrame(animateConfetti);
  else { cancelAnimationFrame(confettiFrame); confettiFrame = null; ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); }
}
updateCard();
