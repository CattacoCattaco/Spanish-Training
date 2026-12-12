const QUESTION_PANEL = document.getElementById("question-panel");
const QUESTION_LABEL = document.getElementById("question-label");
const QUESTION_INPUT = document.getElementById("question-input");

const INCORRECT_POPUP = document.getElementById("incorrect-popup");
const INCORRECT_LABEL = document.getElementById("incorrect-label");
const CLOSE_INCORRECT_POPUP = document.getElementById("close-incorrect-popup");

const DATA_URL = "https://localhost:8008/";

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

async function requestData(path, queryString, acceptedMIME) {
    let url = `${DATA_URL}${path}`;

    if (queryString !== "") {
        url += `?${queryString}`;
    }

    return response = await fetch(url, {
        headers: {
            "Accept": acceptedMIME,
        },
    });
}

function getQueryString(queryData) {
    let queryString = "";

    for (key in queryData) {
        queryString += `${key}=${queryData[key]}&`;
    }

    queryString = queryString.slice(0, -1);

    return queryString;
}

async function newVerbConjugation() {
    const response = await requestData(
        "new-question",
        "",
        "application/json",
    );

    console.log(response);

    if (!response.ok) {
        // TODO: FIX THIS.
        return "";
    }

    const data = await response.json();

    console.log(data);

    currentPronoun = data.pronoun;
    currentTense = data.tense;
    currentVerb = data.verb;

    return data.text;
}

async function newQuestion() {
    stage++;

    let question;
    
    if (stage >= Stage.RESET) {
        stage = Stage.CONJUGATION;
        question = await newVerbConjugation();
    } else if (stage == Stage.DEFINITION) {
        let response = await requestData(
            "definition",
            getQueryString({
                verb: currentVerb,
            }),
            "application/json",
        );

        if (!response.ok) {
            // TODO: FIX THIS.
            return ;
        }

        let definitions = await response.json();

        let definitionCount = definitions.length;
        let isPlural = definitionCount > 1;

        question = `Define ${currentVerb.toLowerCase()} in English. (`
                + `${definitionCount} definition${isPlural ? "s" : ""})`;
    }

    QUESTION_LABEL.innerText = question;

    QUESTION_INPUT.value = "";
    
    QUESTION_PANEL.setAttribute("visible", "true");
    INCORRECT_POPUP.setAttribute("visible", "false");
}

async function checkAnswer() {
    let isCorrect;
    let correctAnswer = "";

    let answer = QUESTION_INPUT.value.toLowerCase();

    if (stage == Stage.CONJUGATION) {
        let response = await requestData(
            "conjugate",
            getQueryString({
                pronoun: currentPronoun,
                tense: currentTense,
                verb: currentVerb,
            }),
            "text/plain",
        );

        if (!response.ok) {
            // TODO: FIX THIS.
            return ;
        }

        correctAnswer = await response.text();

        isCorrect = answer == correctAnswer;
    } else if (stage == Stage.DEFINITION) {
        let response = await requestData(
            "definition",
            getQueryString({
                verb: currentVerb,
            }),
            "application/json",
        );

        if (!response.ok) {
            // TODO: FIX THIS.
            return ;
        }

        let definitions = await response.json();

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
}

function onSubmit() {
    checkAnswer();

    // Don't do what the submit button wants. It's wrong!!!!!
    return false;
}

function start() {
    newQuestion();
}