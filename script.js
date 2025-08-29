console.log("Sportyfy Script Loaded");

// Array of songs
let songs = [
    {name: "Friends", file: "1.mp3"},
    {name: "Heroes Tonight", file: "2.mp3"},
    {name: "Sky High", file: "3.mp3"},
    {name: "Fearless", file: "4.mp3"},
    {name: "On & On", file: "5.mp3"},
    {name: "Invincible", file: "6.mp3"},
];

// Audio element
let audioElement = new Audio();

// Select elements
let masterPlay = document.getElementById("masterPlay");
let progressBar = document.getElementById("MyProgressBar");
let playingGif = document.getElementById("playingGif");
let songButtons = Array.from(document.getElementsByClassName("play-btn")); // All song play buttons

// Add click event to each song button
songButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        audioElement.src = songs[index].file; // Play the correct song
        audioElement.currentTime = 0;
        audioElement.play();
        playingGif.style.opacity = 1;

        // Update bottom play button to pause
        masterPlay.classList.remove("fa-circle-play");
        masterPlay.classList.add("fa-circle-pause");
    });
});

// Bottom play/pause button
masterPlay.addEventListener("click", () => {
    if(audioElement.paused || audioElement.currentTime <= 0){
        audioElement.play();
        masterPlay.classList.remove("fa-circle-play");
        masterPlay.classList.add("fa-circle-pause");
        playingGif.style.opacity = 1;
    } else {
        audioElement.pause();
        masterPlay.classList.remove("fa-circle-pause");
        masterPlay.classList.add("fa-circle-play");
        playingGif.style.opacity = 0;
    }
});

// Update progress bar as song plays
audioElement.addEventListener("timeupdate", () => {
    if(audioElement.duration){
        let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
        progressBar.value = progress;
    }
});

// Seek functionality
progressBar.addEventListener("input", () => {
    if(audioElement.duration){
        audioElement.currentTime = (progressBar.value * audioElement.duration) / 100;
    }
});

// Reset bottom play button & GIF when song ends
audioElement.addEventListener("ended", () => {
    masterPlay.classList.remove("fa-circle-pause");
    masterPlay.classList.add("fa-circle-play");
    playingGif.style.opacity = 0;
});
