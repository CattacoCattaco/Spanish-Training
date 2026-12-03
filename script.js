const QUESTION_PANEL = document.getElementById("question-panel");
const QUESTION_LABEL = document.getElementById("question-label");
const QUESTION_INPUT = document.getElementById("question-input");

const INCORRECT_POPUP = document.getElementById("incorrect-popup");
const INCORRECT_LABEL = document.getElementById("incorrect-label");
const CLOSE_INCORRECT_POPUP = document.getElementById("close-incorrect-popup");

const Pronoun = {
    YO: 0,
    TU: 1,
    EL: 2,
    NOSOTROS: 3,
    ELLOS: 4,
};

const PRONOUN_NAMES = [
    ["Yo"],
    ["Tú"],
    ["Él", "Ella", "Usted"],
    ["Nosotros"],
    ["Ellos", "Ellas", "Ustedes"],
]

const ALL_PRONOUNS = [Pronoun.YO, Pronoun.TU, Pronoun.EL, Pronoun.NOSOTROS, Pronoun.ELLOS];

const Tense = {
    PRESENT: 0,
    PRETERITE: 1,
};

const TENSE_NAMES = [
    "Present",
    "Preterite"
]

const ALL_TENSES = [Tense.PRESENT, Tense.PRETERITE];

class TenseConjugations {
    constructor(pronouns, conjugations) {
        this.conjugations = {};

        for(let i = 0; i < pronouns.length; i++) {
            this.addConjugation(pronouns[i], conjugations[i]);
        }
    }

    addConjugation(pronoun, conjugation) {
        this.conjugations[pronoun] = conjugation
    }
}

class ConjugationSet {
    constructor(tenses, tenseConjugations) {
        this.tenses = {};

        for(let i = 0; i < tenses.length; i++) {
            this.addTense(tenses[i], tenseConjugations[i]);
        }
    }

    addTense(tense, conjugations) {
        this.tenses[tense] = conjugations;
    }
}

const VERBS = ["hablar", "comer", "salir", "venir"];

const REGULAR_CONJUGATIONS_AR = new ConjugationSet(
    ALL_TENSES,
    [
        new TenseConjugations(ALL_PRONOUNS, ["o", "as", "a", "amos", "an"]),
        new TenseConjugations(ALL_PRONOUNS, ["é", "aste", "ó", "amos", "aron"]),
    ]
);
const REGULAR_CONJUGATIONS_ER = new ConjugationSet(
    ALL_TENSES,
    [
        new TenseConjugations(ALL_PRONOUNS, ["o", "es", "e", "emos", "en"]),
        new TenseConjugations(ALL_PRONOUNS, ["í", "iste", "ió", "imos", "ieron"]),
    ]
);
const REGULAR_CONJUGATIONS_IR = new ConjugationSet(
    ALL_TENSES,
    [
        new TenseConjugations(ALL_PRONOUNS, ["o", "es", "e", "imos", "en"]),
        new TenseConjugations(ALL_PRONOUNS, ["í", "iste", "ió", "imos", "ieron"]),
    ]
);

const IRREGULAR_CONJUGATIONS = {
    "salir": new ConjugationSet(
        [Tense.PRESENT],
        [
            new TenseConjugations([Pronoun.YO], ["go"]),
        ]
    ),
    "venir": new ConjugationSet(
        [Tense.PRESENT],
        [
            new TenseConjugations([Pronoun.YO], ["go"]),
        ]
    ),
}

let currentVerb;
let currentTense;
let currentPronoun;

window.onload = start;

function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
}

function newQuestion() {
    currentVerb = pickRandom(VERBS);
    currentTense = pickRandom(ALL_TENSES);
    currentPronoun = pickRandom(ALL_PRONOUNS);

    QUESTION_LABEL.innerText = `Conjugate ${currentVerb} in ${TENSE_NAMES[currentTense]} tense for ${pickRandom(PRONOUN_NAMES[currentPronoun])}`;

    QUESTION_INPUT.value = "";
    
    QUESTION_PANEL.setAttribute("visible", "true");
    INCORRECT_POPUP.setAttribute("visible", "false");
}

function getConjugation(verb, tense, pronoun) {
    let root = verb.slice(0, -2);

    if (verb in IRREGULAR_CONJUGATIONS
            && tense in IRREGULAR_CONJUGATIONS[verb].tenses
            && pronoun in IRREGULAR_CONJUGATIONS[verb].tenses[tense].conjugations) {
        return root + IRREGULAR_CONJUGATIONS[verb].tenses[tense].conjugations[pronoun];
    }

    if (verb.endsWith("ar")) {
        return root + REGULAR_CONJUGATIONS_AR.tenses[tense].conjugations[pronoun];
    } else if (verb.endsWith("er")) {
        return root + REGULAR_CONJUGATIONS_ER.tenses[tense].conjugations[pronoun];
    } else if (verb.endsWith("ir")) {
        return root + REGULAR_CONJUGATIONS_IR.tenses[tense].conjugations[pronoun];
    }

    console.log("Couldn't match verb ending");
    return "ERROR";
}

function checkAnswer() {
    let correctConjugation = getConjugation(currentVerb, currentTense, currentPronoun);

    if (QUESTION_INPUT.value.toLowerCase() === correctConjugation) {
        console.log("Correct");
        newQuestion();
    }
    else {
        console.log("Incorrect");
        QUESTION_PANEL.setAttribute("visible", "false");
        INCORRECT_POPUP.setAttribute("visible", "true");
        INCORRECT_LABEL.innerText = `Incorrect. The correct conjugation was ${correctConjugation}.`;
    }

    // Don't do what the submit button wants. It's wrong!!!!!
    return false;
}

function start() {
    newQuestion();
}