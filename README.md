# essay grader

mr. adams' automatic essay grader. students submit essays and get a grade based on his grading rules.

## how to run locally :D

1. make sure you have [node.js](https://nodejs.org) installed

2. clone the repository and install dependencies: (i think?)
```bash
npm install
```

3. start the server:
```bash
npm run dev
```

4. open your browser and it can start grading :>
   - student page: http://localhost:2020

## grading rules

- -50% if essay is not between 500–1000 words
- -1% per use of "very", "really", or any form of "get"
- -1% per spelling mistake
- -5% per sentence ending in a preposition
- -3% per pair of nearby sentences starting with the same word
- grade floors at -200%