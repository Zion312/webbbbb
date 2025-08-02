const song = document.getElementById("song");
const lyricsContainer = document.getElementById("lyrics");

const lyrics = [
  { time: 0, text: "Aku ingin jadi teman nyamanmu" },
  { time: 8, text: "Tempat kauhilangkan keluh kesahmu" },
  { time: 12, text: "Kita berbincang tak karuan tanpa beban" },
  { time: 18, text: "Dan juga khayalan tentang masa depan" },
  { time: 25, text: "Ku tak ingin cepat berlalu (berlalu)" },
  { time: 32, text: "Waktu yang kupunya denganmu" },
  { time: 35, text: "Kita berdansa dan tertawa, gandeng tangan" },
  { time: 42, text: "Semoga bergema sampai selamanya" },

  { time: 49, text: "Dunia pasti ada akhirnya" },
  { time: 55, text: "Bintang-bintang pun ada umurnya" },
  { time: 61, text: "Maka tenang saja, kita di sini berdua" },
  { time: 70, text: "Nikmati sementara yang ada" },

  { time: 85, text: "Bersandar padaku, taruh di bahuku" },
  { time: 90, text: "Relakan semua, bebas semaumu (bebas semaumu)" },
  { time: 96, text: "Percayalah, ini sayang terlewatkan" },
  { time: 103, text: "Kusampaikan dalam nyanyian, bergema sampai s'lamanya" },

  { time: 132, text: "Dunia pasti ada akhirnya" },
  { time: 139, text: "Bintang-bintang pun ada umurnya" },
  { time: 145, text: "Maka tenang saja, kita di sini berdua" },
  { time: 154, text: "Nikmati sementara yang ada" },

  { time: 160, text: "Bintang-bintang pun ada umurnya" },
  { time: 169, text: "Maka tenang saja, kita di sini berdua" },
  { time: 178, text: "Nikmati sementara yang ada" },

  { time: 185, text: "Semoga bergema selamanya" },
  { time: 117, text: "" }
];

let currentIndex = 0;
let hasShown = Array(lyrics.length).fill(false);

// Buat elemen semua lirik, tapi sembunyikan dulu
lyrics.forEach((line) => {
  const p = document.createElement("p");
  p.textContent = line.text;
  p.className = "lyric-line";
  lyricsContainer.appendChild(p);
});

const lines = document.querySelectorAll(".lyric-line");

song.addEventListener("timeupdate", () => {
  const currentTime = song.currentTime;

  lyrics.forEach((line, i) => {
    if (
      !hasShown[i] &&
      currentTime >= line.time &&
      (i === lyrics.length - 1 || currentTime < lyrics[i + 1].time)
    ) {
      lines[i].classList.add("show");
      hasShown[i] = true;
    }
  });
});