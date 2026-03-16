// the dictionary stuff
const nspell = require("nspell");

let spellChecker = null;

async function loadSpellChecker() {
    const dict = (await import("dictionary-en")).default;
    spellChecker = nspell(dict);
}

// helper constants
const NASTY_REGEX = /\b(very|really|get|gets|got|gotten|getting)\b/gi;
const PREPOSITIONS = new Set([
    "about", "above", "across", "after", "against", "along",
    "at", "before", "by", "down", "for", "from", "in", "into",
    "of", "off", "on", "out", "over", "through", "to",
    "under", "up", "with", "without"
]);

// helper functions (unfortunately like in cs)
function countWords(text) {
    return text.trim().split(/\s+/).filter(w => w.length > 0).length;
}

function splitSentences(text) {
    return text.match(/[^.!?]+[.!?]+/g) || [];
}

function lastWord(sentence) {
    const match = sentence.match(/([a-zA-Z]+)[^a-zA-Z]*$/);
    return match ? match[1].toLowerCase() : null;
}

function firstWord(sentence) {
    const match = sentence.match(/^[^a-zA-Z]*([a-zA-Z]+)/);
    return match ? match[1].toLowerCase() : null;
}

// the actual grading :o
function gradeEssay(essay) {
    let deductions = 0;
    const reasons = [];

    // word count cehck
    const wordCount = countWords(essay);
    if (wordCount < 500 || wordCount > 1000) {
        deductions += 50;
        // note to self: new line aint no working >:
        reasons.push(`word count is ${wordCount} (must be 500–1000): -50%...\n“it’s literally just one button to click to check the count!”`);
    }

    // nasty no-no's D:
    const nastyMatches = [...essay.matchAll(NASTY_REGEX)];
    if (nastyMatches.length > 0) {
        deductions += nastyMatches.length;
        reasons.push(`${nastyMatches.length} nasty no-no(s) found: -${nastyMatches.length}%`);
    }

    // my favorite! spelling erorrs...
    if (spellChecker) {
        const words = essay.match(/\b[a-zA-Z]+\b/g) || [];
        const misspelled = [];
        const seen = new Set();
    
        for (const word of words) {
            const lower = word.toLowerCase();
            if (!seen.has(lower) && !spellChecker.correct(lower)) {
                misspelled.push(lower);
                seen.add(lower);
            }
        }
    
        if (misspelled.length > 0) {
            deductions += misspelled.length;
            reasons.push(`${misspelled.length} misspelled word(s) (${misspelled.join(", ")}): -${misspelled.length}%`);
        }
    }

    // prepositions
    const sentences = splitSentences(essay);
    let prepCount = 0;
    for (const sentence of sentences) {
        const lw = lastWord(sentence);
        if (lw && PREPOSITIONS.has(lw)) prepCount++;
    }
    if (prepCount > 0) {
        deductions += prepCount * 5;
        reasons.push(`lord forbid ${prepCount} sentence(s) end in a preposition 😱: -${prepCount * 5}%`);
    }

    // n2ssswtsw smth like that (no 2 same sentences start with the same word)
    // uh the pairs of sentences one
    const countedPairs = new Set();
    for (let i = 0; i < sentences.length; i++) {
        for (let j = i + 1; j <= i + 3 && j < sentences.length; j++) {
            const a = firstWord(sentences[i]);
            const b = firstWord(sentences[j]);
            if (a && b && a == b) {
                const key = `${i}-${j}`;
                if (!countedPairs.has(key)) {
                    countedPairs.add(key);
                    deductions += 3;
                }
            }
        }
    }
    if (countedPairs.size > 0) reasons.push(`${countedPairs.size} pair(s) of sentences starting with the same word: -${countedPairs.size * 3}%`);

    const grade = Math.max(-200, 100 - deductions);
    return { grade, reasons };
}

module.exports = { gradeEssay, loadSpellChecker };