// Efek confetti/sprinkler sederhana menggunakan canvas
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');

let confettis = [];
const colors = ['#ff5e57', '#f8b500', '#00c1d4', '#6a67ce', '#ff9f1c'];

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Membuat objek confetti
function createConfetti() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height,
    r: Math.random() * 6 + 4, // ukuran
    d: Math.random() * 30 + 10,
    color: colors[Math.floor(Math.random() * colors.length)],
    tilt: Math.floor(Math.random() * 10) - 5,
    tiltAngle: 0,
    tiltAngleIncrement: Math.random() * 0.07 + 0.05
  };
}

// Inisialisasi confetti
for (let i = 0; i < 150; i++) {
  confettis.push(createConfetti());
}

// Animasi confetti
function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confettis.forEach((c, index) => {
    ctx.beginPath();
    ctx.lineWidth = c.r;
    ctx.strokeStyle = c.color;
    ctx.moveTo(c.x + c.tilt + c.r / 2, c.y);
    ctx.lineTo(c.x + c.tilt, c.y + c.tilt + c.r / 2);
    ctx.stroke();
  });

  updateConfetti();
  requestAnimationFrame(drawConfetti);
}

// Update posisi confetti
function updateConfetti() {
  confettis.forEach((c, index) => {
    c.tiltAngle += c.tiltAngleIncrement;
    c.y += (Math.cos(c.d) + 3 + c.r / 2) / 2;
    c.x += Math.sin(c.d);
    c.tilt = Math.sin(c.tiltAngle - index / 3) * 15;

    if (c.y > canvas.height) {
      confettis[index] = createConfetti();
    }
  });
}

drawConfetti();
