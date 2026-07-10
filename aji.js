
  const player = document.getElementById('player');
  const playBtn = document.getElementById('play');
  const audio = document.getElementById('audio');
  const lyricsOverlay = document.getElementById('lyricsOverlay');

  let isPlaying = false;

  // Contoh lirik dengan waktu (detik)
  const lyrics = [
  { time: 0, text: "Dan berlalu" },
  { time: 3, text: "Wajahmu"},
  { time: 4.5, text: "temani malamku"},

  { time: 8.5, text: "yang penuh rindu"},
  { time: 13, text: "Bisikan tenang"},
  { time: 16.3, text: "terdengar"},
  { time: 18, text: "di malam panjangku"},
  { time: 23, text: "sayang"},

];
const fakeCashier = document.getElementById("fakeCashier");
const musicPage = document.getElementById("musicPage");
const nextBtn = document.getElementById("nextBtn");

nextBtn.addEventListener("click", () => {
    fakeCashier.classList.add("hide");

    setTimeout(() => {
        musicPage.classList.add("show");
    }, 500); // setelah fade out selesai

    setTimeout(() => {
        playMusic();
    }, 1000);
});
playBtn.addEventListener('click', () => {
  if (!isPlaying) {
    playMusic();
  } else {
    pauseMusic();
  }
});

function playMusic() {
  isPlaying = true;
  playBtn.textContent = '⏸️';
  audio.play();
  player.classList.add('play');
musicPage.classList.add("play");
  lyricsOverlay.style.display = "flex";
  spawnMeteor();
meteorInterval = setInterval(spawnMeteor, 3000);
}

function pauseMusic() {
  isPlaying = false;
  playBtn.textContent = '▶️';
  audio.pause();
  
musicPage.classList.remove("play");
  player.classList.remove('play');
  lyricsOverlay.style.display = "none";
  clearInterval(meteorInterval);
}
let meteorInterval;

function spawnMeteor(){
    const total = Math.random() < 0.5 ? 1 : 3;

    for(let i=0;i<total;i++){
        setTimeout(()=>{
            const m = document.createElement("div");
            m.className = "meteor";
            m.style.top = (-500 + Math.random() * 180) + "px";
m.style.left = (window.innerWidth + 50 + Math.random() * 150) + "px";
            musicPage.appendChild(m);
            m.style.zIndex = "1000";

            m.addEventListener("animationend",()=>m.remove());
        }, i*200);
    }
}

// klik sembarang dianggap pause
document.addEventListener("click", (e) => {
  if (isPlaying && e.target !== playBtn) {
    pauseMusic();
  }
});

audio.onended = () => {
  isPlaying = false;
  playBtn.textContent = '▶️';
  player.classList.remove('play');
  musicPage.classList.remove("play");
  lyricsOverlay.style.display = "none";
  clearInterval(meteorInterval);
};

  // Sinkronisasi lirik: hanya tampilkan 3 baris
 audio.ontimeupdate = () => {
  const current = audio.currentTime;
  let activeIndex = -1;

  lyrics.forEach((line, index) => {
    if (current >= line.time && (lyrics[index+1] ? current < lyrics[index+1].time : true)) {
      activeIndex = index;
    }
  });

  // Buat div jika belum ada
  // Buat div kalau belum ada
if (lyricsOverlay.children.length === 0) {
  lyrics.forEach((line) => {
    const div = document.createElement("div");
    div.classList.add("lyrics-line");

    const original = document.createElement("div");
    original.classList.add("original");
    original.textContent = line.text;

    div.appendChild(original);

    lyricsOverlay.appendChild(div);
  });
}

  // Update kelas untuk efek slide di tengah
  Array.from(lyricsOverlay.children).forEach((lineDiv, idx) => {
    lineDiv.classList.remove("active", "previous", "next");
    if (idx === activeIndex) lineDiv.classList.add("active");
    if (idx === activeIndex - 1) lineDiv.classList.add("previous");
    if (idx === activeIndex + 1) lineDiv.classList.add("next");
  });
};