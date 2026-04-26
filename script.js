const songs = [
    {
    title: "Never Say Never",
    src: "https://www.image2url.com/r2/default/audio/1777205403351-63d30580-d31c-4ee8-8c51-30b9cea2ba0c.mp3",
    cover: "https://i.ibb.co.com/p6w1FKY3/stock-vector-never-say-never-positive-printable-sign-lettering-calligraphy-vector-illustration-12888.jpg"
  },
  {
    title: "Lucid Dreams",
    src: "https://www.image2url.com/r2/default/audio/1777205172520-38b64492-d0fa-4a93-b446-bfbd3fdb299d.mp3",
    cover: "https://i.ibb.co.com/YTN2V8n1/Juice-WRLD-Lucid-Dreams.png"
  }
];

let index = 0;

const audio = document.getElementById("audio");
const cover = document.getElementById("cover");
const title = document.getElementById("title");
const playBtn = document.getElementById("playBtn");
const progress = document.getElementById("progress");
const time = document.getElementById("time");
const img = document.querySelector(".cover-container img");
const text = "Welcome To My Portofolio";
const typingEl = document.getElementById("typing-text");
const intro = document.getElementById("intro");

let i = 0;

function typingEffect() {
  if (i < text.length) {
    typingEl.innerHTML += text.charAt(i);
    i++;
    setTimeout(typingEffect, 50);
  } else {
    // tunggu sebentar lalu hilang
    setTimeout(() => {
      intro.style.opacity = "0";
      intro.style.transition = "1s";

      setTimeout(() => {
        intro.style.display = "none";
      }, 1000);

    }, 1000);
  }
}

typingEffect();


/* LOAD */
function loadSong(i) {
  audio.src = songs[i].src;
  cover.src = songs[i].cover;
  title.innerText = songs[i].title;
}

/* PLAY / PAUSE (VERSI AMAN) */
function playPause() {
  if (audio.paused) {
    audio.play().then(() => {
      playBtn.innerText = "⏸";
      img.style.animationPlayState = "running"; // MUTER
    }).catch(err => {
      console.log(err);
    });
  } else {
    audio.pause();
    playBtn.innerText = "▶";
    img.style.animationPlayState = "paused"; // STOP
  }
}

/* NEXT / PREV */
function next() {
  index = (index + 1) % songs.length;
  loadSong(index);
  audio.play();
  playBtn.innerText = "⏸";
}

function prev() {
  index = (index - 1 + songs.length) % songs.length;
  loadSong(index);
  audio.play();
  playBtn.innerText = "⏸";
}

/* PROGRESS */
audio.addEventListener("timeupdate", () => {
  const { currentTime, duration } = audio;

  const percent = (currentTime / duration) * 100;
  progress.style.width = percent + "%";

  time.innerText = `${formatTime(currentTime)} / ${formatTime(duration)}`;
});

function formatTime(sec) {
  if (isNaN(sec)) return "0:00";
  let m = Math.floor(sec / 60);
  let s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

/* DEBUG (BIAR KELIHATAN) */
audio.addEventListener("canplay", () => {
  console.log("Audio siap diputar ✅");
});

audio.addEventListener("error", () => {
  console.log("Audio gagal load ❌");
});

/* INIT */
loadSong(index);