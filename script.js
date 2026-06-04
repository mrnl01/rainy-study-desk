// Open / Close Dropdown

function toggleBreakBox(){

    const box =
    document.getElementById("breakBox");

    if(box.style.display === "block"){

        box.style.display = "none";

    }else{

        box.style.display = "block";
    }
}

//time counter
let sessionCount =
parseInt(
localStorage.getItem(
"sessionCount"
)) || 0;

let studyMinutes =
parseInt(
localStorage.getItem(
"studyMinutes"
)) || 0;


// Add Break

function addBreak(){

    const input =
    document.getElementById("breakInput");

    const text =
    input.value.trim();

    if(text === "") return;

    let breaks =
    JSON.parse(
        localStorage.getItem("breaks")
    ) || [];

    breaks.push(text);

    localStorage.setItem(
        "breaks",
        JSON.stringify(breaks)
    );

    input.value = "";

    renderBreaks();
}


// Display Breaks

function renderBreaks(){

    const list =
    document.getElementById("breakList");

    list.innerHTML = "";

    let breaks =
    JSON.parse(
        localStorage.getItem("breaks")
    ) || [];

    breaks.forEach(item => {

        const li =
        document.createElement("li");

        li.textContent = item;

        list.appendChild(li);

    });
}


// Delete Entire Day

function clearBreaks(){

    const sure =
    confirm(
        "Delete today's break log?"
    );

    if(sure){

        localStorage.removeItem(
            "breaks"
        );

        renderBreaks();
    }
}

const player =
document.getElementById(
    "audioPlayer"
);

function playDefaultSong(){

    player.src =
    "rain1.mp3";

    player.play();
}

function playCustomSong(){

    const file =
    document.getElementById(
        "songUpload"
    ).files[0];

    if(!file){

        alert(
        "Please select a song."
        );

        return;
    }

    const songURL =
    URL.createObjectURL(file);

    player.src = songURL;

    player.play();
}

function pauseSong(){

    player.pause();
}

// Load Existing Entries

window.onload = function(){

    renderBreaks();

};
// ====================
// RAIN SOUND
// ====================

let rainPlaying = false;

function toggleRain(){

    const rainAudio =
        document.getElementById("rainAudio");

    if(rainPlaying){

        rainAudio.pause();

    }else{

        rainAudio.play();

    }

    rainPlaying = !rainPlaying;
}


// ====================
// POMODORO TIMER
// ====================

let timer;
let timeLeft = 25 * 60;
let running = false;

function updateDisplay(){

    let minutes =
        Math.floor(timeLeft / 60);

    let seconds =
        timeLeft % 60;

    document.getElementById("time")
    .innerText =
    `${minutes}:${seconds
        .toString()
        .padStart(2,"0")}`;
}


function startTimer(){

    if(running) return;

    running = true;

    timer = setInterval(() => {

        timeLeft--;

        updateDisplay();

        if(timeLeft <= 0){

            clearInterval(timer);

            running = false;

            alert("Pomodoro Complete");

        }

    },1000);

}


function pauseTimer(){

    clearInterval(timer);

    running = false;

}


function resetTimer(){

    clearInterval(timer);

    running = false;

    timeLeft = 25 * 60;

    updateDisplay();

}


// Initial Display

updateDisplay();

