import app from "./firebase.js";
import { getFirestore, collection, getDocs, doc, updateDoc, arrayUnion } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const db = getFirestore(app);
let allSongs = [];

async function loadSongs() {
  const snapshot = await getDocs(collection(db, "songs"));
  allSongs = [];
  snapshot.forEach(song => allSongs.push({ id: song.id, ...song.data() }));
  displaySongs(allSongs);
}

function displaySongs(songs) {
  const container = document.getElementById("songs");
  container.innerHTML = "";
  songs.forEach(song => {
    container.innerHTML += `
      <div class="song">
        <img src="${song.imageURL}" style="width:100px;height:100px;">
        <h3>${song.title} - ${song.artist}</h3>
        <p>Genre: ${song.genre}</p>
        <audio controls src="${song.musicURL}"></audio>
        <p>Views: ${song.views || 0} | Likes: ${song.likes || 0}</p>
        <input type="text" id="comment-${song.id}" placeholder="Comment">
        <button onclick="addComment('${song.id}')">Comment</button>
        <button onclick="likeSong('${song.id}', ${song.likes || 0})">Like</button>
        <button onclick="playSong('${song.id}', ${song.views || 0})">Play</button>
        <button onclick="download('${song.musicURL}')">Download</button>
      </div>
    `;
  });
}

window.download = url => window.open(url);

window.playSong = async (id, views) => {
  const songRef = doc(db, "songs", id);
  await updateDoc(songRef, { views: views + 1 });
};

window.likeSong = async (id, likes) => {
  const songRef = doc(db, "songs", id);
  await updateDoc(songRef, { likes: likes + 1 });
};

window.addComment = async (id) => {
  const text = document.getElementById("comment-" + id).value;
  if(!text) return;
  const songRef = doc(db, "songs", id);
  await updateDoc(songRef, { comments: arrayUnion(text) });
  document.getElementById("comment-" + id).value = "";
};

window.searchSong = () => {
  const val = document.getElementById("search").value.toLowerCase();
  const filtered = allSongs.filter(s => s.title.toLowerCase().includes(val));
  displaySongs(filtered);
};

loadSongs();