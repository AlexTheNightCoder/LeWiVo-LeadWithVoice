import { notesList, scalesDict } from "./notes-scales-data.js";
import { createScale, createChords } from "./scale-chords.js";
import { deriveChordQuality, deriveRomanNumeral } from "./quality-numeral.js";
import { generateChords } from "./voice-leading-generation.js";


let includeSus = false; 
let selectedRoot = null;
let selectedScale = null;
let startingChord = null; 
let startingNumber = null;
let chosenNumber = null;
let scalePattern = null; 
let scaleCreated = null;
let chordsToChooseFrom = null;
let currentProgression = [];
let selectedChord = null;
let chordsCreated = null;


function markSelected(groupButtons, buttonClicked) {
    groupButtons.forEach((button) => {
        button.classList.remove("selected");
    });
    buttonClicked.classList.add("selected");
}

function displayChordResults(chordProgression) {
    let progressionResults = ``;
    chordProgression.forEach((chord) => {
        const pitchesList = chord["pitches"];
        const root = chord["name"];
        const chosenNumber = chord["chosenNumber"];
        const modeChosen = chord["pattern"];
        const pattern = scalesDict[modeChosen];
        scaleCreated = createScale(chosenNumber, pattern)
        const rootIndex = scaleCreated.indexOf(root);
        const quality = deriveChordQuality(chord);
        const romanNumeral = deriveRomanNumeral(rootIndex, quality, root, scaleCreated);
        progressionResults += `<div class="chord-result">(${romanNumeral}) ${root}${quality}: ${pitchesList[0]}-${pitchesList[1]}-${pitchesList[2]}</div>`
    })
    chordRowContainer.innerHTML = progressionResults;
    if (chordProgression.length !== 0) {
        removeInfo.textContent = ""
    }
}

function displayChordOptions(chordsToChooseFrom, scaleCreated) {
    chordsToChooseFrom.sort((a, b) => a.noteNumber - b.noteNumber);
    let i = 1; 
    let html = ``;
    chordsToChooseFrom.forEach((chord) => {
        const pitchesList = chord["pitches"];
        const root = chord["name"];
        const rootIndex = scaleCreated.indexOf(root);
        const quality = deriveChordQuality(chord);
        const romanNumeral = deriveRomanNumeral(rootIndex, quality, root, scaleCreated);
        html += `<button class="option-${i}", id="${i}">(${romanNumeral}) ${root}${quality}: ${pitchesList[0]}-${pitchesList[1]}-${pitchesList[2]}</button>`;
        i++;
    })
    optionButtonContainer.innerHTML = html; 

}


function renderStart(scalePattern) {
    scaleCreated = createScale(0, scalePattern);
    const chords = createChords(scaleCreated, scalePattern, includeSus);
    let index = 0;
    chords.forEach((chord) => {
        const root = chord["name"];
            const rootIndex = scaleCreated.indexOf(root);
            const quality = deriveChordQuality(chord, notesList);
            const romanNumeral = deriveRomanNumeral(rootIndex, quality, root, scaleCreated);
            index++;
            const startingButton = document.getElementById(`${index}`)
            startingButton.textContent = `${romanNumeral}`;
    })
}

function renderStartGrid() {
    let html = ``
    if (includeSus) {
        for (let i = 1; i < 22; i++){
            html += `<button class="start-${i}" id="${i}">${i}</button>`
        }
    } else {
        for (let i = 1; i < 8; i++) {
            html += `<button class="start-${i}" id="${i}">${i}</button>`
        }
    }
    startingGrid.innerHTML = html;
}






const susChoice = document.querySelector(".sus-choice");
const rootButtons = document.querySelectorAll(".root-grid button");
const scaleButtons = document.querySelectorAll(".scale-selection button");
const startingGrid = document.querySelector(".starting-grid");
const generateChordsButton = document.querySelector(".generate-chords button");
const errorBoxLeft = document.querySelector(".error-left");
const optionButtonContainer = document.querySelector(".option-button-container");
const submitButton = document.querySelector(".submit-choice");
const chordRowContainer = document.querySelector(".chord-row");
const removeLastButton = document.querySelector(".remove-last");
const removeInfo = document.querySelector(".remove-info");


susChoice.addEventListener("click", () => {
    if (!includeSus) {
        includeSus = true;
        susChoice.textContent = "Sus chords: On"
    } else {
        includeSus = false; 
        susChoice.textContent = "Sus chords: Off"
    }
    renderStartGrid();
    startingNumber = null;
    startingChord = null;
    susChoice.classList.toggle("selected");
    if (scalePattern) {
        renderStart(scalePattern)
    }
    if (currentProgression.length !== 0) {
        displayChordResults(currentProgression);
        let chord = currentProgression[currentProgression.length - 1];
        let chosenNumber = chord["chosenNumber"];
        let modeChosen = chord["pattern"];
        let scaleChosen = scalesDict[modeChosen];
        scaleCreated = createScale(chosenNumber, scaleChosen);
        chordsCreated = createChords(scaleCreated, modeChosen, includeSus);
        chordsToChooseFrom = generateChords(chord, scaleCreated, chordsCreated);
        displayChordOptions(chordsToChooseFrom, scaleCreated);
        selectedChord = null;
}

})

rootButtons.forEach((button) => {
    button.addEventListener("click", () => {
        markSelected(rootButtons, button);
        selectedRoot = button.textContent.trim();
        chosenNumber = notesList.indexOf(selectedRoot)
    })
})


scaleButtons.forEach((button) => {
    button.addEventListener("click", () => {
        markSelected(scaleButtons, button);
        selectedScale = button.textContent.trim();
        scalePattern = scalesDict[selectedScale];
        renderStart(scalePattern);
        if (chosenNumber !== null) {
            scaleCreated = createScale(chosenNumber, scalePattern);
        }
    })
})

startingGrid.addEventListener("click", (event) => {
    if (event.target.tagName === "BUTTON") {
        markSelected(startingGrid.querySelectorAll("button"), event.target);
        startingChord = event.target.id;
        startingNumber = Number(startingChord) - 1
    }
})

generateChordsButton.addEventListener("click", () => {
    if (chosenNumber !== null && scalePattern !== null && startingNumber !== null) {
            errorBoxLeft.textContent = ""
            let scalePattern = scalesDict[selectedScale];
            scaleCreated = createScale(chosenNumber, scalePattern);
            chordsCreated = createChords(scaleCreated, selectedScale, includeSus);
            let chord = chordsCreated[startingNumber];
            currentProgression.push(chord);
            displayChordResults(currentProgression);
            chordsToChooseFrom = generateChords(chord, scaleCreated, chordsCreated);
            displayChordOptions(chordsToChooseFrom, scaleCreated);
            selectedChord = null;
            
    } else {
        errorBoxLeft.textContent = "Error: not all values required are selected!"
    }
})

submitButton.addEventListener("click", () => {
    if (selectedChord) {
        currentProgression.push(selectedChord);
        displayChordResults(currentProgression);
        let chord = currentProgression[currentProgression.length - 1];
        chordsToChooseFrom = generateChords(chord, scaleCreated, chordsCreated);
        displayChordOptions(chordsToChooseFrom, scaleCreated);
        selectedChord = null;
    }

})


optionButtonContainer.addEventListener("click", (event) => {
    if (event.target.tagName === "BUTTON") {
        markSelected(optionButtonContainer.querySelectorAll("button"), event.target);
        let selectedId = event.target.id;
        let idNumber = Number(selectedId) - 1
        selectedChord = chordsToChooseFrom[idNumber];
    }
})

removeLastButton.addEventListener("click", () => {
    if (currentProgression.length === 0) {
        selectedChord = null;
        chordsToChooseFrom = null;
        chordRowContainer.textContent = "";
        optionButtonContainer.innerHTML = "";
        removeInfo.textContent = "No result to remove";
    } else {
        currentProgression.pop();
        if (currentProgression.length === 0) {
            selectedChord = null;
            chordsToChooseFrom = null;
            chordRowContainer.textContent = "";
            optionButtonContainer.innerHTML = "";
        } else {
            removeInfo.textContent = "";
            displayChordResults(currentProgression);
            let chord = currentProgression[currentProgression.length - 1];
            let chosenNumber = chord["chosenNumber"];
            let modeChosen = chord["pattern"];
            let scaleChosen = scalesDict[modeChosen];
            scaleCreated = createScale(chosenNumber, scaleChosen);
            chordsCreated = createChords(scaleCreated, modeChosen, includeSus);
            chordsToChooseFrom = generateChords(chord, scaleCreated, chordsCreated);
            displayChordOptions(chordsToChooseFrom, scaleCreated);
            selectedChord = null;
        }

    }
  
})
