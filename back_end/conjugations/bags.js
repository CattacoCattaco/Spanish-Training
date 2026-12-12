const processes = require('../processes/processes');
const {
    Pronoun,
    PRONOUN_OF_NAME,
    Tense,
    TENSE_NAMES,
} = require('./conjugation_rules');
const { VERB_CATEGORIES } = require('./categorization');
const { shuffle } = require('../utils/arrays');

// Weights of each tense (total = bag size)
// Prime bag sizes are preferable to minimize overlap of different bags being
// restocked (Be like cicadas)
// Current size: 23
const TENSE_WEIGHTS = {
    [Tense.PRESENT]: 5,
    [Tense.PRETERITE]: 18,
};

// Weights of each pronoun (total = bag size)
// Prime bag sizes are preferable to minimize overlap of different bags being
// restocked (Be like cicadas)
// Current size: 29
const PRONOUN_WEIGHTS = {
    "Yo": 5,
    "Tú": 6,
    "Él": 2,
    "Ella": 2,
    "Usted": 2,
    "Nosotros": 6,
    "Ellos": 2,
    "Ellas": 2,
    "Ustedes": 2,
};

// Weights of each category for each tense (total = bag size)
// Prime bag sizes are preferable to minimize overlap of different bags being
// restocked (Be like cicadas)
// Bag sizes accross tenses can be same though, since by definition you would
// never need to refill them at the same time anyway
const VERB_CATEGORY_WEIGHTS = {
    [Tense.PRESENT]: {
        "yo irregulars": 4,
        "boots": 11,
        "irregulars": 17,
        "regulars": 29,
    },
    [Tense.PRETERITE]: {
        "yo irregulars": 4,
        "boots": 11,
        "irregulars": 17,
        "regulars": 29,
    },
};

let tenseBag = [];
let pronounBag = [];
let verbCategoryBags = [];
let verbBags = [];

function restockBag(bag, weights) {
    for (item in weights) {
        for (let i = 0; i < weights[item]; i++) {
            bag.push(item);
        }
    }

    shuffle(bag);
}

function pickFromBag(bag, weights) {
    if (bag.length === 0) {
        restockBag(bag, weights);
    }

    return bag.pop();
}

function initializeVerbAndVerbCategoryBags() {
    for (let tense = 0; tense < VERB_CATEGORIES.length; tense++) {
        verbCategoryBags.push([]);
        verbBags.push({});

        for (category in VERB_CATEGORIES[tense]) {
            verbBags[tense][category] = [];
        }
    }
}

initializeVerbAndVerbCategoryBags();

function newVerbConjugation() {
    let question = {};

    let pronounName = pickFromBag(pronounBag, PRONOUN_WEIGHTS);
    question.pronoun = PRONOUN_OF_NAME[pronounName];

    question.tense = parseInt(pickFromBag(tenseBag, TENSE_WEIGHTS));

    let categoryWeights = VERB_CATEGORY_WEIGHTS[question.tense];
    let categoryBag = verbCategoryBags[question.tense];

    let verbCategory = pickFromBag(categoryBag, categoryWeights);

    if (verbCategory === "yo irregulars") {
        currentPronoun = Pronoun.YO;
        pronounName = "Yo";
    }

    let verbBag = verbBags[question.tense][verbCategory];
    let verbWeights = VERB_CATEGORIES[question.tense][verbCategory];

    question.verb = pickFromBag(verbBag, verbWeights);

    question.text = `Conjugate ${question.verb.toLowerCase()} in `
            + `${TENSE_NAMES[question.tense].toLowerCase()} tense for `
            + `${pronounName.toLowerCase()}`;
    
    return question;
}

processes.register("/new-question/", (req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(newVerbConjugation()));
})

module.exports = { };