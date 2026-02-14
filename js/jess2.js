
const music = document.getElementById("bg-music");

if (sessionStorage.getItem("musicStarted")) {
    const savedTime = sessionStorage.getItem("musicTime");
    if (savedTime) music.currentTime = savedTime;

    music.play().catch(() => {});
}

window.addEventListener("load", () => {
    document.body.classList.add("fade-in");

    const photos = document.querySelectorAll(".photo");

    photos.forEach((photo, index) => {
        setTimeout(() => {
            photo.classList.add("show");
        }, index * 250); // délai entre chaque image
    });
});