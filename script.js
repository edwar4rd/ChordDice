const roots = [
    "C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"
];

const types = [
    "", "m", "7", "m7", "maj7", "sus4", "dim", "aug"
];

function getRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function generateChord() {
    const root = getRandom(roots);
    const type = getRandom(types);
    return root + type;
}

document.getElementById('generateBtn').addEventListener('click', () => {
    document.getElementById('chordDisplay').innerText = generateChord();
});
