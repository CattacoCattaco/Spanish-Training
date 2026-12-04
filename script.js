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

const VERBS = ["leer", "caer", "almorzar", "pagar", "tocar", "tener", "decir", "hablar", "comer", "salir", "venir", "ser", "ir", "estar", "dormir", "servir", "pedir"];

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

// Irregular verbs without root changes (Boots don't count)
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
    "caer": new ConjugationSet(
        [Tense.PRESENT],
        [
            new TenseConjugations([Pronoun.YO], ["igo"]),
        ]
    ),
    "estar": new ConjugationSet(
        [Tense.PRESENT, Tense.PRETERITE],
        [
            new TenseConjugations([Pronoun.YO, Pronoun.TU, Pronoun.EL, Pronoun.ELLOS], ["oy", "ás", "á", "án"]),
            new TenseConjugations(ALL_PRONOUNS, ["uve", "uviste", "uvo", "uvimos", "uvieron"]),
        ]
    ),
}

// Irregular verbs with root changes (Boots don't count)
const VERY_IRREGULAR_CONJUGATIONS = {
    "ser": new ConjugationSet(
        ALL_TENSES,
        [
            new TenseConjugations(ALL_PRONOUNS, ["soy", "eres", "es", "somos", "son"]),
            new TenseConjugations(ALL_PRONOUNS, ["fui", "fuiste", "fue", "fuimos", "fueron"]),
        ]
    ),
    "ir": new ConjugationSet(
        ALL_TENSES,
        [
            new TenseConjugations(ALL_PRONOUNS, ["voy", "vas", "va", "vamos", "van"]),
            new TenseConjugations(ALL_PRONOUNS, ["fui", "fuiste", "fue", "fuimos", "fueron"]),
        ]
    ),
    "tener": new ConjugationSet(
        ALL_TENSES,
        [
            new TenseConjugations([Pronoun.YO], ["tengo"]),
            new TenseConjugations(ALL_PRONOUNS, ["tuve", "tuviste", "tuvo", "tuvimos", "tuvieron"]),
        ]
    ),
    "decir": new ConjugationSet(
        ALL_TENSES,
        [
            new TenseConjugations([Pronoun.YO], ["digo"]),
            new TenseConjugations(ALL_PRONOUNS, ["dije", "dijiste", "dijo", "dijimos", "dijeron"]),
        ]
    ),
}

const BOOT_E_I = {
    from: "e",
    to: "i"
}

const BOOT_E_IE = {
    from: "e",
    to: "ie"
}

const BOOT_O_UE = {
    from: "o",
    to: "ue"
}

const BOOTS = {
    "tener": BOOT_E_IE,
    "decir": BOOT_E_I,
    "almorzar": BOOT_O_UE,
    "servir": BOOT_E_I,
    "pedir": BOOT_E_I,
    "dormir": BOOT_O_UE,
}

let currentVerb;
let currentTense;
let currentPronoun;

window.onload = start;

function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
}

function endsWithVowel(text) {
    return (text.endsWith("a") || text.endsWith("e") || text.endsWith("i")
            || text.endsWith("o") || text.endsWith("u"));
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

function hasSpecialConjugation(specialList, verb, tense, pronoun) {
    if (!(verb in specialList)) {
        return false;
    }
    
    if (!(tense in specialList[verb].tenses)) {
        return false;
    }

    return pronoun in specialList[verb].tenses[tense].conjugations
}

function getConjugation(verb, tense, pronoun) {
    if (hasSpecialConjugation(VERY_IRREGULAR_CONJUGATIONS, verb, tense, pronoun)) {
        return VERY_IRREGULAR_CONJUGATIONS[verb].tenses[tense].conjugations[pronoun];
    }

    let root = verb.slice(0, -2);

    if (verb in BOOTS) {
        let boot = BOOTS[verb];

        if (tense == Tense.PRESENT) {
            if (pronoun != Pronoun.NOSOTROS) {
                let subPos = root.lastIndexOf(boot.from);
                root = root.slice(0, subPos) + boot.to + root.slice(subPos + 1);
            }
        } else if (tense == Tense.PRETERITE && verb.endsWith("ir")) {
            if (pronoun == Pronoun.EL || pronoun == Pronoun.ELLOS) {
                let subPos = root.lastIndexOf(boot.from);
                root = root.slice(0, subPos) + boot.to.slice(0, 1) + root.slice(subPos + 1);
            }
        }
    }

    if (hasSpecialConjugation(IRREGULAR_CONJUGATIONS, verb, tense, pronoun)) {
        return root + IRREGULAR_CONJUGATIONS[verb].tenses[tense].conjugations[pronoun];
    }

    if (verb.endsWith("ar")) {
        if (tense == Tense.PRETERITE && pronoun == Pronoun.YO) {
            if(root.endsWith("c")) {
                root = root.slice(0, -1) + "qu";
            } else if (root.endsWith("g")) {
                root += "u";
            } else if (root.endsWith("z")) {
                root = root.slice(0, -1) + "c";
            }
        }
        return root + REGULAR_CONJUGATIONS_AR.tenses[tense].conjugations[pronoun];
    } else if (verb.endsWith("er")) {
        if (tense == Tense.PRETERITE && endsWithVowel(root)) {
            if (pronoun == Pronoun.TU) {
                return root + "íste";
            } else if (pronoun == Pronoun.EL) {
                return root + "yó";
            } else if (pronoun == Pronoun.NOSOTROS) {
                return root + "ímos";
            } else if (pronoun == Pronoun.ELLOS) {
                return root + "yeron";
            }
        }

        return root + REGULAR_CONJUGATIONS_ER.tenses[tense].conjugations[pronoun];
    } else if (verb.endsWith("ir")) {
        if (tense == Tense.PRETERITE && endsWithVowel(root)) {
            if (pronoun == Pronoun.EL) {
                return root + "yó";
            } else if (pronoun == Pronoun.ELLOS) {
                return root + "yeron";
            }
        }
        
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