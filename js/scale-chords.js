import { notesList } from "./notes-scales-data.js";
export function createScale(chosenNumber, pattern) {
    const scale = [];
    let noteNumber = 0;
    const rotated = notesList.slice(chosenNumber).concat(notesList.slice(0, chosenNumber));
    rotated.forEach((note) => {
        if (pattern.includes(noteNumber)) {
            scale.push(note)
        };
        noteNumber++
    })
    return scale
}

export function createChords(scale, pattern, includeSus) {
    let chosenNumber = notesList.indexOf(scale[0]);
    let chords = [];
    let noteNumber = 0;
    let offsetLibrary = [1,2,3]
    for (const note of scale) {
        let pitch1 = null;
        let pitch2 = null;
        let pitch3 = null;
        let isRoot = null;
        for (let i = 0; i < 3; i++) {
            pitch1 = note;
            pitch2 = scale[(noteNumber + offsetLibrary[i]) % scale.length]
            pitch3 = scale[(noteNumber + 4) % scale.length];
            const pitchesList = [pitch1, pitch2, pitch3];
            if (noteNumber === 0) {
                isRoot = true;
            } else {
                isRoot = false;
            }

            let quality = null; 
            if (chords.length % 3 === 0) {
                quality = "sus2";
            } else if (chords.length % 3 === 2) {
                quality = "sus4";
            } else {
                quality = "";
            }
            chords.push({
                pitches: pitchesList,
                name: note,
                quality: quality,
                isRoot: isRoot,
                chosenNumber: chosenNumber,
                pattern: pattern,
                noteNumber: noteNumber
            })
        }
        noteNumber++;
    }
    if (includeSus) {
        return chords;
    }
    let chordsWithoutSus = chords.filter((chord) => {
        return chord.quality !== "sus2" && chord.quality !== "sus4";
    });
    return chordsWithoutSus;
}
