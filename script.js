
const audios = document.querySelectorAll("audio");

audios.forEach(audio => {
    audio.addEventListener("play", () => {
        audios.forEach(a => {
            if (a !== audio) {
                a.pause();
            }
        });
    });
});