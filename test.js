const { gradeEssay, loadSpellChecker } = require("./grader");

async function main() {
    await loadSpellChecker();
    console.log(gradeEssay("I went to the store and bougth some applez."));
}

main();