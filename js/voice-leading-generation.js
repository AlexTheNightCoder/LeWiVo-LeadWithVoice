export function movePitchByStep(pitch, scale, direction) {
    const index = scale.indexOf(pitch);
    const newIndex = (index + direction + scale.length) % scale.length;
    return scale[newIndex];
}


export function findAllCandidatePitchSets(pitches, scale) {
    const candidates = [];
    for (let i = 0; i < 3; i++) {
        for (const direction of [-1, 1]) {
            const candidate = [...pitches];
            candidate[i] = movePitchByStep(pitches[i], scale, direction)
            candidates.push(candidate);
        }

    }

    for (let i = 0; i < 3; i++) {
        for (let j = i + 1; j < 3; j++) {
            for (const direction1 of [-1, 1]) {
                for (const direction2 of [-1, 1]) {
                    const candidate = [...pitches];
                    candidate[i] = movePitchByStep(pitches[i], scale, direction1)
                    candidate[j] = movePitchByStep(pitches[j], scale, direction2);
                    candidates.push(candidate);
                }
            }
        }
    }

    return candidates;
}

// Here is the problem function breaking voice-leading and inversions together! 
export function findMatchingChords(givenChord, chords) {
    const foundChords = [];
    let newChordObject = createNewChordObject(givenChord, chords);
    if (newChordObject) {
        foundChords.push(newChordObject);
    }
        //chords.filter((chord) => {
        //return samePitchesSet(givenChord, chords);
    //})
    const foundChord = foundChords[0];
    if (foundChord) {
        return foundChord;
    }
}

export function pickMatch(foundChords, candidatePitches) {
    if (foundChords.length === 1) {
        return foundChords[0];
    }
    let firstPitch = candidatePitches[0]
    for (const match of foundChords) {
        let matchRoot = match["name"];
        if (firstPitch === matchRoot) {
            return match 
        } 
    }
    return null; 
}



export function createNewChordObject(givenChord, chordsGenerated) {
    let givenChordPitchesList = givenChord["pitches"];
    let pitch1 = givenChordPitchesList[0];
    let pitch2 = givenChordPitchesList[1];
    let pitch3 = givenChordPitchesList[2];
    for (const chord of chordsGenerated) {
        let totalMatches = 0;
        let currentPitchesList = chord["pitches"];
        let note = chord["name"];
        let quality = chord["quality"];
        let isRoot = chord["isRoot"];
        let chosenNumber = chord["chosenNumber"];
        let pattern = chord["pattern"];
        let noteNumber = chord["noteNumber"];

        for (const pitch of currentPitchesList) {
            if (pitch === pitch1 || pitch === pitch2 || pitch === pitch3) {
                totalMatches++
            }
        }
        if (totalMatches === 3) {
            let newChordObject = {
                pitches: givenChordPitchesList,
                name: note,
                quality: quality,
                isRoot: isRoot,
                chosenNumber: chosenNumber,
                pattern: pattern,
                noteNumber: noteNumber
            }
            return newChordObject; 
        }
    }
}

export function haveSameNotes(a, b) {
    return a.length === b.length && a.every((note) => b.includes(note));
}


export function filterCandidateChords(candidateChordGiven, startingChord) {
    let pitchesList = candidateChordGiven["pitches"];
    if (new Set(pitchesList).size !== pitchesList.length) {
        return null;
    }
    if (haveSameNotes(pitchesList, startingChord["pitches"])) {
        return null;
    }
    //if (!samePitchesSet(candidateChordGiven, chords)) {
      //  return null;
    //}
    return candidateChordGiven;
}


export function generateChords(chord, scaleCreated, chordsCreated) {
    const candidates = findAllCandidatePitchSets(chord["pitches"], scaleCreated);
    let candidateObjects = [];
    candidates.forEach((array) => {
        let candidateChord = {
            pitches: array
        }
        candidateObjects.push(candidateChord);
    })
    let foundChords = [];
    let filteredCandidates = null;
    candidateObjects.forEach((object) => {
        filteredCandidates = filterCandidateChords(object, chord)
        if (filteredCandidates) {
            foundChords.push(filteredCandidates);
        }
    })
    let chordsToChooseFrom = [];
    foundChords.forEach((chordObject) => {
        let foundChord = findMatchingChords(chordObject, chordsCreated);
        if (foundChord) {
            chordsToChooseFrom.push(foundChord);
        }
    })
    return chordsToChooseFrom;
}
