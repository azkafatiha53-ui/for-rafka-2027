
/* ==================================
   ROMANTIC AMBIENT MUSIC
================================== */

const musicButton =
    document.getElementById("musicButton");

let audioContext = null;

let masterGain = null;

let musicPlaying = false;

let musicTimer = null;

let activeOscillators = [];


/* MUSICAL CHORDS */

const melody = [

    [196.00, 246.94, 293.66],

    [174.61, 220.00, 261.63],

    [146.83, 196.00, 246.94],

    [164.81, 207.65, 246.94]

];

let chordIndex = 0;


/* PLAY MUSIC */

function playChord() {

    if (!musicPlaying) return;

    const chord = melody[chordIndex];

    chord.forEach(frequency => {

        const oscillator =
            audioContext.createOscillator();

        const gain =
            audioContext.createGain();

        oscillator.type = "sine";

        oscillator.frequency.value = frequency;

        const now = audioContext.currentTime;

        gain.gain.setValueAtTime(
            0,
            now
        );

        gain.gain.linearRampToValueAtTime(
            0.025,
            now + 1
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            now + 3.5
        );

        oscillator.connect(gain);

        gain.connect(masterGain);

        oscillator.start(now);

        oscillator.stop(now + 4);

        activeOscillators.push(oscillator);

        oscillator.onended = () => {

            activeOscillators =
                activeOscillators.filter(
                    item => item !== oscillator
                );

        };

    });

    chordIndex =
        (chordIndex + 1) % melody.length;

}


/* START MUSIC */

async function startMusic() {

    if (musicPlaying) return;

    const AudioContextClass =
        window.AudioContext ||
        window.webkitAudioContext;

    if (!AudioContextClass) {

        alert("Browser tidak mendukung musik.");

        return;

    }

    audioContext =
        audioContext || new AudioContextClass();

    await audioContext.resume();

    masterGain =
        audioContext.createGain();

    masterGain.gain.value = 0.6;

    masterGain.connect(
        audioContext.destination
    );

    musicPlaying = true;

    musicButton.classList.add("playing");

    musicButton.textContent = "♫";

    playChord();

    musicTimer =
        setInterval(playChord, 3500);

}


/* STOP MUSIC */

function stopMusic() {

    musicPlaying = false;

    clearInterval(musicTimer);

    if (masterGain && audioContext) {

        masterGain.gain.setTargetAtTime(
            0,
            audioContext.currentTime,
            0.1
        );

    }

    activeOscillators.forEach(oscillator => {

        try {
            oscillator.stop();
        } catch (error) {}

    });

    activeOscillators = [];

    musicButton.classList.remove("playing");

    musicButton.textContent = "♫";

}


/* MUSIC BUTTON */

musicButton.addEventListener("click", () => {

    if (musicPlaying) {

        stopMusic();

    } else {

        startMusic();

    }

});
