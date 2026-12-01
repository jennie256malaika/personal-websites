// List of photos - add or change file names in the images folder
const photos = ["photo1.jpeg", "photo2.jpeg"];
let current = 0;

const img = document.getElementById("photo1.jpeg");

function showPhoto(i) {
  current = (i + photos.length) % photos.length;
  img.src = photos[current];
}

img.addEventListener("click", () => showPhoto(current + 1));
document.getElementById("nextBtn").addEventListener("click", () => showPhoto(current + 1));
document.getElementById("prevBtn").addEventListener("click", () => showPhoto(current - 1));
