import app from "./firebase.js";
import { getStorage, ref, uploadBytesResumable, getDownloadURL } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";
import { getFirestore, collection, addDoc, getDocs, doc, deleteDoc } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAuth, onAuthStateChanged } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const storage = getStorage(app);
const db = getFirestore(app);
const auth = getAuth(app);

// Protect admin page
onAuthStateChanged(auth, user => { if(!user) window.location="login.html"; });

async function loadSongs() {
  const snapshot = await getDocs(collection(db, "songs"));
  const container = document.getElementById("allSongs");
  container.innerHTML = "";
  snapshot.forEach(s => {
    const data = s.data();
    container.innerHTML += `
      <div class="song">
        <h4>${data.title} - ${data.artist} [${data.genre}]</h4>
        <audio controls src="${data.musicURL}"></audio>
        <button onclick="deleteSong('${s.id}')">Delete</button>
      </div>
    `;
  });
}
loadSongs();

window.deleteSong = async (id) => { await deleteDoc(doc(db,"songs",id)); loadSongs(); };

window.uploadSong = async () => {
  const title = document.getElementById("title").value;
  const artist = document.getElementById("artist").value;
  const genre = document.getElementById("genre").value;
  const musicFile = document.getElementById("music").files[0];
  const imageFile = document.getElementById("image").files[0];
  const musicRef = ref(storage,"music/"+musicFile.name);
  const imgRef = ref(storage,"images/"+imageFile.name);

  const uploadTask = uploadBytesResumable(musicRef, musicFile);
  uploadTask.on('state_changed', snapshot=>{
    document.getElementById("uploadProgress").value = (snapshot.bytesTransferred/snapshot.totalBytes)*100;
  });
  await uploadTask;
  const musicURL = await getDownloadURL(musicRef);
  await uploadBytesResumable(imgRef, imageFile);
  const imageURL = await getDownloadURL(imgRef);

  await addDoc(collection(db,"songs"),{
    title, artist, genre, musicURL, imageURL,
    views:0, likes:0, comments:[]
  });

  alert("Uploaded!");
  loadSongs();
};