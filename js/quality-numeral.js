import { notesList } from "./notes-scales-data.js";
export function deriveChordQuality(chord) {
    let pitchesList = chord["pitches"];
    let root = chord["name"];
    let rootIndex = notesList.indexOf(root);
    let quality = chord.quality;
    let minorSecond = null;
    let raisedFourth = null;
    let raisedSecond = null;

    const intervals = pitchesList.map((pitch) => {
        const pitchIndex = notesList.indexOf(pitch);
        return (pitchIndex - rootIndex + 12) % 12;
    });
    if (quality === "sus2" || quality === "sus4") {
        minorSecond = intervals.includes(1);
        raisedSecond = intervals.includes(3);
        if (intervals.includes(6) && !intervals.includes(5) && !intervals.includes(4)) {
            raisedFourth = true;
        }
    }

    const majorThird = intervals.includes(4);
    const minorThird = intervals.includes(3);
    const perfectFifth = intervals.includes(7);
    const diminishedFifth = intervals.includes(6);
    const augmentedFifth = intervals.includes(8);

    if (quality === "sus2" && minorSecond) {
        if (diminishedFifth) {
            return "°susb2"
        } else if (augmentedFifth) {
            return "+susb2";
        }
        return "susb2";
    }
    if (quality === "sus2" && raisedSecond) {
        return "sus#2"
    }
    if (quality === "sus4" && raisedFourth) {
        if (augmentedFifth) {
            return "+sus#4"
        }
        return "sus#4"
    }

    if (quality === "sus2" && perfectFifth) {
        return "sus2";
    } else if (quality === "sus2" && augmentedFifth) {
        return "+sus2";
    } else if (quality === "sus2" && diminishedFifth) {
        return "°sus2"
    }
    if (quality === "sus4" && perfectFifth) {
        return "sus4";
    } else if (quality === "sus4" && augmentedFifth) {
        return "+sus4";
    } else if (quality === "sus4" && diminishedFifth) {
        return "°sus4"
    }
    if (majorThird && perfectFifth) {
        return ""
    } else if (minorThird && perfectFifth) {
        return "m"
    } else if (majorThird && augmentedFifth) {
        return "+"
    } else if (minorThird && diminishedFifth) {
        return "°"
    }
}

export function deriveRomanNumeral(rootIndex, quality, rootName, scaleCreated) {
    let chromaticRootIndex = notesList.indexOf(rootName);
    let third = scaleCreated[(rootIndex + 2) % 7];
    let thirdIndex = notesList.indexOf(third);
    let secondaryQuality = "";
    if ((thirdIndex - chromaticRootIndex + 12) % 12 === 4) {
        secondaryQuality = "";
    } else if ((thirdIndex - chromaticRootIndex + 12) % 12 === 3) {
        secondaryQuality = "m";
    }
    const degreesList = ["I", "i", "II", "ii", "III", "iii", "IV", "iv", "V", "v", "VI", "vi", "VII", "vii"];
    rootIndex *= 2;

    if (quality === "m" || secondaryQuality === "m" || quality === "°") {
        rootIndex++;
    }
    let romanNumeral = degreesList[rootIndex];
    let numeralQuality = "";
    if (quality === "sus2") {
        numeralQuality = "sus2";
    } else if (quality === "+sus2") {
        numeralQuality = ""
    } else if (quality === "sus4") {
        numeralQuality = "sus4";
    }
    if (quality === "°") {
        numeralQuality = "°";
    } else if (quality === "+") {
        numeralQuality = "+";
    }
    if (quality !== "m") {
        numeralQuality = quality;
    }

    let numeralString = `${romanNumeral}${numeralQuality}`
    return numeralString;
}
