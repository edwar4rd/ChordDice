// Chord generator logic
const roots = [
    "C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"
];

const types = [
    "", "m", "7", "m7", "maj7", "sus4", "dim", "aug"
];

// Chord formulas as intervals (in semitones) from root
const chordFormulas = {
    "": [0, 4, 7],          // major
    "m": [0, 3, 7],          // minor
    "7": [0, 4, 7, 10],      // dominant 7th
    "m7": [0, 3, 7, 10],      // minor 7th
    "maj7": [0, 4, 7, 11],      // major 7th
    "sus4": [0, 5, 7],          // sus4
    "dim": [0, 3, 6],          // diminished
    "aug": [0, 4, 8],          // augmented
};

// All notes (for calculating intervals)
const allNotes = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

// Get random item from array
function getRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// Given root and type, return array of note names with octave for Tone.js (e.g., ["C4","E4","G4"])
function getChordNotesWithOctave(root, type, baseOctave = 4) {
    // Always stack the chord upwards from baseOctave (e.g. C major = C4 E4 G4)
    const formula = chordFormulas[type] || chordFormulas[""];
    const rootIndex = allNotes.indexOf(root);
    return formula.map((intv, i) => {
        // If passing an octave boundary, increment octave
        let noteIndex = (rootIndex + intv);
        let octave = baseOctave + Math.floor(noteIndex / 12);
        return allNotes[noteIndex % 12] + octave;
    });
}

// Render chord on staff using VexFlow
function renderStaff(chordNotes, root, type) {
    // Clean up previous rendering
    document.getElementById('staff').innerHTML = "";

    const { Factory, EasyScore, System } = Vex.Flow;
    const vf = new Factory({
        renderer: { elementId: 'staff' },
    });

    const score = vf.EasyScore();

    const width = document.getElementById('staff').clientWidth;
    const system = vf.System({ width: width });

    console.log("(" + chordNotes.join(" ") + ")/w");
    system
        .addStave({
            voices: [
                score.voice(score.notes("(" + chordNotes.join(" ") + ")/w", { stem: 'up' })),
            ]
        })
        .addClef('treble');

    vf.draw();
}

// Audio functions using Tone.js
async function playChord(notes) {
    await Tone.start();
    const synth = new Tone.PolySynth().toDestination();
    synth.triggerAttackRelease(notes, "1");
}

async function playNotes(notes) {
    await Tone.start();
    const synth = new Tone.Synth().toDestination();
    const noteLength = 0.3;
    const noteInterval = 0.5;
    let time = Tone.now();
    for (let n of notes) {
        synth.triggerAttackRelease(n, noteLength, time);
        time += noteInterval;
    }
}

// Main logic
let currentChord = { root: "C", type: "" };
let currentChordNotes = [];

function updateChord() {
    const root = getRandom(roots);
    const type = getRandom(types);
    currentChord = { root, type };
    renderChord();
}

function renderChord() {
    const { root, type } = currentChord;
    document.getElementById('chordDisplay').innerText = root + type;
    const notes = getChordNotesWithOctave(root, type);
    renderStaff(notes);
    currentChordNotes = notes;
}

document.getElementById('generateBtn').addEventListener('click', updateChord);

document.getElementById('playChordBtn').addEventListener('click', async () => {
    await playChord(currentChordNotes);
});

document.getElementById('playNotesBtn').addEventListener('click', async () => {
    await playNotes(currentChordNotes);
});

// Initial state
renderChord();
