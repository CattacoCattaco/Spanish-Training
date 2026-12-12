const QUESTION_PANEL = document.getElementById("question-panel");
const QUESTION_LABEL = document.getElementById("question-label");
const QUESTION_INPUT = document.getElementById("question-input");

const INCORRECT_POPUP = document.getElementById("incorrect-popup");
const INCORRECT_LABEL = document.getElementById("incorrect-label");
const CLOSE_INCORRECT_POPUP = document.getElementById("close-incorrect-popup");


const Stage = {
    CONJUGATION: 0,
    DEFINITION: 1,
    RESET: 2,
}

let currentVerb;
let currentTense;
let currentPronoun;

let stage = Stage.RESET;

window.onload = start;

function newVerbConjugation() {
    QUESTION_LABEL.innerText = `Conjugate ${currentVerb.toLowerCase()} in `
            + `${TENSE_NAMES[currentTense].toLowerCase()} tense for `
            + `${pronounName.toLowerCase()}`;
}

function newQuestion() {
    stage++;
    
    if (stage >= Stage.RESET) {
        stage = Stage.CONJUGATION;
        newVerbConjugation();
    } else if (stage == Stage.DEFINITION) {
        let definitionCount = DEFINITIONS[currentVerb].length;
        QUESTION_LABEL.innerText = `Define ${currentVerb.toLowerCase()}`
                + ` in English. (${definitionCount} definition`
                + `${definitionCount > 1 ? "s" : ""})`;
    }

    QUESTION_INPUT.value = "";
    
    QUESTION_PANEL.setAttribute("visible", "true");
    INCORRECT_POPUP.setAttribute("visible", "false");
}

function checkAnswer() {
    let isCorrect;
    let correctAnswer = "";

    let answer = QUESTION_INPUT.value.toLowerCase();

    if (stage == Stage.CONJUGATION) {
        correctAnswer = getConjugation(currentVerb, currentTense,
                currentPronoun);
        isCorrect = answer == correctAnswer;
    } else if (stage == Stage.DEFINITION) {
        let definitions = DEFINITIONS[currentVerb];

        let guesses = answer.replaceAll(/,\s*/g, ",").replaceAll("to ", "")
        guesses = guesses.split(",");

        isCorrect = true;
        for (let i = 0; i < definitions.length; i++) {
            correctAnswer += definitions[i][0] + ", ";

            if(isCorrect) {
                let definitionIncluded = false;

                for (let j = 0; j < guesses.length; j++) {
                    if (definitions[i].includes(guesses[i])) {
                        definitionIncluded = true;
                        break;
                    }
                }
                
                if (!definitionIncluded) {
                    isCorrect = false;
                }
            }
        }

        correctAnswer = correctAnswer.slice(0, -2);
    }

    if (isCorrect) {
        newQuestion();
    }
    else {
        QUESTION_PANEL.setAttribute("visible", "false");
        INCORRECT_POPUP.setAttribute("visible", "true");
        INCORRECT_LABEL.innerText = `Incorrect. The correct answer was`
                + ` ${correctAnswer}.`;
    }

    // Don't do what the submit button wants. It's wrong!!!!!
    return false;
}

function start() {
    newQuestion();
}