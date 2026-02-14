const envelope = document.getElementById("envelope");
const music = document.getElementById("bg-music");

envelope.addEventListener("click", () => {

    music.play().then(() => {
        /* mémorise que l'utilisateur a autorisé le son */
        sessionStorage.setItem("musicStarted", "true");
        sessionStorage.setItem("musicTime", music.currentTime);
    }).catch(err => {
        console.log("Lecture bloquée:", err);
    });

    envelope.classList.add("open");

    setTimeout(() => {
        document.body.classList.add("fade-out");
    }, 1000);

    setTimeout(() => {
        /* sauvegarde position juste avant changement de page */
        sessionStorage.setItem("musicTime", music.currentTime);
        window.location.href = "jess2.html";
    }, 1800);
});
