let playlist = [];
let playing = false;
let progress = 0;
let interval;

function addSong() {
  let name = document.getElementById("songName").value.trim();
  let artist = document.getElementById("artistName").value.trim();
  if (name && artist) {
    let song = { name, artist };
    playlist.push(song);
    displayPlaylist();
    document.getElementById("songName").value = "";
    document.getElementById("artistName").value = "";
  }
}

function deleteSong(index) {
  playlist.splice(index, 1);
  displayPlaylist();
}

function moveUp(index) {
  if (index > 0) {
    [playlist[index - 1], playlist[index]] = [playlist[index], playlist[index - 1]];
    displayPlaylist();
  }
}

function moveDown(index) {
  if (index < playlist.length - 1) {
    [playlist[index + 1], playlist[index]] = [playlist[index], playlist[index + 1]];
    displayPlaylist();
  }
}

function shuffleSongs() {
  playlist.sort(() => Math.random() - 0.5);
  displayPlaylist();
}

function filterSongs() {
  let query = document.getElementById("searchBox").value.toLowerCase();
  let items = document.querySelectorAll("#playlist li");
  items.forEach(item => {
    let text = item.textContent.toLowerCase();
    item.style.display = text.includes(query) ? "flex" : "none";
  });
}

function playSong() {
  if (!playing && playlist.length > 0) {
    playing = true;
    progress = 0;
    document.getElementById("progressBar").style.width = "0%";

    interval = setInterval(() => {
      if (progress >= 100) {
        clearInterval(interval);
        playing = false;
      } else {
        progress += 1;
        document.getElementById("progressBar").style.width = progress + "%";
      }
    }, 200); // simulate 20 seconds
  }
}

function stopSong() {
  clearInterval(interval);
  playing = false;
  progress = 0;
  document.getElementById("progressBar").style.width = "0%";
}

function displayPlaylist() {
  let list = document.getElementById("playlist");
  list.innerHTML = "";
  playlist.forEach((song, index) => {
    list.innerHTML += `
      <li>
        <span>${song.name} - ${song.artist}</span>
        <div>
          <button onclick="moveUp(${index})">⬆</button>
          <button onclick="moveDown(${index})">⬇</button>
          <button onclick="deleteSong(${index})">❌</button>
        </div>
      </li>`;
  });
}
