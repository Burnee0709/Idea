function start() {
  document.getElementById("startScreen").style.display = "none";
  document.getElementById("main").style.display = "block";
}

function yesLove() {
  const box = document.getElementById("loveBox");

  box.style.display = "block";
  box.innerHTML =
    "💖 Чи үнэхээр гайхалтай хүн юм аа.<br>" +
    "The more I think about other girls the more I realize that my heart always comes back to you. ❤️<br>" +
    "No matter how many people I see,you are the one who stays in my mind and feelings";

  document.getElementById("bgMusic").play();
}

function moveButton() {
  const noBtn = document.getElementById("noBtn");

  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}
