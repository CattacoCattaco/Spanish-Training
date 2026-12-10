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

const PRONOUN_OF_NAME = {
    "Yo": Pronoun.YO,
    "Tú": Pronoun.TU,
    "Él": Pronoun.EL,
    "Ella": Pronoun.EL,
    "Usted": Pronoun.EL,
    "Nosotros": Pronoun.NOSOTROS,
    "Ellos": Pronoun.ELLOS,
    "Ellas": Pronoun.ELLOS,
    "Ustedes": Pronoun.ELLOS,
}

const ALL_PRONOUNS = [
    Pronoun.YO,
    Pronoun.TU,
    Pronoun.EL,
    Pronoun.NOSOTROS,
    Pronoun.ELLOS,
];

const Tense = {
    PRESENT: 0,
    PRETERITE: 1,
};

const TENSE_NAMES = [
    "Present",
    "Preterite",
]

const ALL_TENSES = [
    Tense.PRESENT,
    Tense.PRETERITE,
];

const Stage = {
    CONJUGATION: 0,
    DEFINITION: 1,
    RESET: 2,
}

const DEFINITIONS = {
    "abstenerse": [["abstain"]],
    "acostarse": [["go to bed", "lie down"]],
    "adquirir": [["buy", "purchase", "acquire"], ["achieve", "get", "gain"],
            ["obtain", "acquire", "come by", "take on"]],
    "agradecer": [["thank"]],
    "almorzar": [["lunch", "eat lunch"]],
    "apellidarse": [["be last named", "have the last name"]],
    "apurarse": [["hurry", "hurry up"], ["worry"]],
    "argüir": [["argue", "make a case", "contend"], ["deduce"]],
    "asustar": [["scare", "frighten"], ["startle"]],
    "asustarse": [["get scared", "get frightened"],
            ["be scared", "be frightened"]],
    "atañer": [["be of concern to", "have to do with", "concern"]],
    "atenerse": [["accept", "live with", "deal wth"], ["abide by"]],
    "atribuir": [["attribute"], ["assign", "give"]],
    "avergonzarse": [["feel ashamed", "feel embarrassed", "be ashamed",
            "be embarrassed"]],
    "bañarse": [["shower", "take a shower"], ["bathe", "take a bath"],
            ["swim"]],
    "bendecir": [["bless", "wish well", "sanctify", "favor", "favour"],
            ["thank"]],
    "caer": [["fall", "fall down"]],
    "callar": [["quiet"]],
    "callarse": [["keep secret"], ["fall silent", "become quiet", "hush"]],
    "cerrar": [["close", "shut"]],
    "comer": [["eat"]],
    "costar": [["cost"]],
    "conducir": [["drive"], ["run", "manage"], ["lead to"]],
    "construir": [["construct", "build", "put up", "form"]],
    "contener": [["contain", "include"], ["hold back", "restrain"],
            ["control"]],
    "contradecir": [["contradict", "disagree with", "go against"]],
    "crecer": [["grow"]],
    "dar": [["give", "hand", "pass", "donate"], ["teach"], ["bear", "produce"],
            ["organize", "organise", "throw", "hold"], ["cause to be", "make"]],
    "deber": [["should", "be obligated to"], ["must"], ["owe (money)"]],
    "decir": [["say", "tell", "talk to"]],
    "deducir": [["deduce", "work out"], ["deduct", "subtract"]],
    "desdecir": [["retract", "go back on", "withdraw", "back down",
            "take back"]],
    "desleír": [["dissolve"], ["dilute"]],
    "desosar": [["debone"], ["pit", "stone"]],
    "despedirse": [["say goodbye", "bid farewell", "see off"], ["resign"]],
    "despertarse": [["wake up"]],
    "desvaír": [["fade (something)", "fade"], ["diminish", "lessen"]],
    "desvestirse": [["get undressed", "disrobe"]],
    "detener": [["stop"], ["detain", "hold", "arrest"]],
    "devolver": [["return", "bring back", "give back"]],
    "divertirse": [["have fun", "have a good time"]],
    "disolver": [["dissolve"], ["break up"], ["disperse"]],
    "doler": [["hurt"]],
    "dormir": [["sleep"], ["spend the night"], ["put to sleep"]],
    "dormirse": [["fall asleep"], ["slack off", "get lazy"], ["get careless"],
            ["go numb"]],
    "ducharse": [["shower", "take a shower"]],
    "encontrar": [["find"], ["discover", "spot"], ["meet"]],
    "engreír": [["spoil", "indulge", "pamper"]],
    "engullir": [["gobble", "scarf", "wolf"], ["guzzle"]],
    "enojar": [["anger", "infuriate", "irk", "irritate", "enrage", "outrage"]],
    "enojarse": [["get angry", "get mad"], ["fight", "argue"], ["fall out"]],
    "entender": [["understand"]],
    "entretener": [["entertain", "amuse"], ["distract"]],
    "equivocarse": [["make a mistake", "be wrong", "be mistaken", "get wrong"]],
    "estar": [["be"]],
    "evitar": [["avoid", "keep clear of", "stay away from"]],
    "freír": [["fry"]],
    "fregar": [["wash"], ["scrub"], ["mop"]],
    "hablar": [["talk", "speak"]],
    "hacer": [["make"], ["do"]],
    "huir": [["run away", "flee", "evade"], ["escape", "break out"]],
    "inducir": [["induce", "force", "bring on"]],
    "inquirir": [["inquuire about", "ask about", "question"]],
    "intentar": [["try", "attempt"]],
    "introducir": [["put into", "insert"], ["introduce"],
            ["enter", "type in", "get in"]],
    "ir": [["go"]],
    "irse": [["leave", "be off"]],
    "jugar": [["play"], ["gamble with"]],
    "lavarse": [["wash", "wash up"]],
    "leer": [["read"]],
    "levantarse": [["get up", "stand up", "rise", "rise up", "get out of bed"],
            ["rise up to", "stand up against"], ["peel", "peel off"]],
    "llamarse": [["be called", "have the name"]],
    "maldecir": [["curse", "wish harm to", "wish evil to"]],
    "mantener": [["uphold", "stick with", "affirm"], ["provide for"], ["keep"]],
    "maquillarse": [["put on makeup"]],
    "merecer": [["deserve"], ["be worth"]],
    "mirarse": [["look at oneself", "check oneself out"]],
    "morder": [["bite"], ["pinch", "catch"]],
    "morir": [["die"]],
    "mover": [["move", "shift"], ["control", "activate", "drive"]],
    "muñir": [["rig", "manipulate"]],
    "necesitar": [["need"]],
    "oír": [["hear"]],
    "oler": [["smell"]],
    "pagar": [["pay"]],
    "pedir": [["order", "ask for", "request"], ["demand", "expect"],
            ["purchase"]],
    "peinarse": [["brush"], ["comb"]],
    "pensar": [["think", "believe"]],
    "perder": [["lose"], ["leak", "waste"], ["miss"]],
    "pintar": [["paint"], ["draw"], ["seem", "appear", "look"], ["describe"]],
    "pintarse": [["put on makeup", "wear makeup"]],
    "planear": [["plan"], ["glide"]],
    "poder": [["can", "be able to"]],
    "poner": [["put"]],
    "ponerse": [["set (sun)", "set (sky)", "set (spacce)"], ["put yourself"],
            ["set about", "start to"], ["put on"], ["confront"], ["pick on"]],
    "predecir": [["predict"]],
    "preferir": [["prefer"]],
    "producir": [["produce"], ["happen"]],
    "quejarse": [["complain", "gripe"], ["groan"]],
    "querer": [["want"], ["love", "like"]],
    "quitarse": [["get out of the way"], ["take off"]],
    "reargüir": [["retort"], ["dispute", "challenge"]],
    "recomendar": [["recomend", "suggest", "advise"]],
    "reducir": [["reduce", "shrink", "shorten"], ["overcome"]],
    "reír": [["laugh"]],
    "reírse": [["laugh"], ["laugh at", "make fun of", "ridicule"],
            ["ignore", "disregard", "scoff at"]],
    "regar": [["water"], ["spill"], ["flow through"]],
    "relajarse": [["relax"], ["slack off"]],
    "remover": [["agitate", "stir", "toss", "shake"], ["remove", "oust"]],
    "repetir": [["repeat", "do again", "do over"], ["imitate", "mimic"],
            ["retake", "resit"], ["have seconds of", "have seconds"]],
    "reproducir": [["reproduce", "replicate", "copy", "duplicate", "repeat"],
            ["recur", "spread"]],
    "retener": [["retain"], ["hold prisoner"]],
    "saber": [["know", "learn (preterite)", "be familiar with"],
            ["have a flavor", "have a flavour", "taste"]],
    "salir": [["go out", "leave"], ["go out with", "date"], 
            ["sprout", "come out"]],
    "secarse": [["dry oneself", "dry oneself off"], ["dry up", "run dry"],
            ["heal up", "heal over", "heal"]],
    "sentarse": [["sit", "sit down"], ["settle"]],
    "sentir": [["feel", "sense", "hear", "taste", "think"],
            ["regret", "feel bad about", "feel sorry about"]],
    "ser": [["be"]],
    "servir": [["serve"], ["provide", "deliver"], ["function", "work"],
            ["use as"], ["be useful for", "be good for"]],
    "sonreír": [["smile"]],
    "tañer": [["play (instrument)"], ["ring"]],
    "tener": [["have"]],
    "traducir": [["translate"], ["clarify", "reword", "explain", "rephrase"]],
    "traer": [["bring"], ["have on you", "have on hand", "hold"]],
    "tratar": [["address"], ["have dealings with"], ["be about"], ["handle"],
            ["treat", "cure"], ["try", "attempt"]],
    "tocar": [["touch"], ["play (instrument)"]],
    "venir": [["come", "arrive"], ["return", "come back"]],
    "vestirse": [["get dressed"]],
    "ver": [["see", "watch"], ["understand"],
            ["consider", "look at", "go over", "examine"]],
    "volar": [["fly"], ["bomb", "blow up", "explode"]],
    "volver": [["return", "come back"], ["start over", "do again", "redo"]],
    "zambullirse": [["dive", "plunge"], ["engross yourself"]],
}

const REGULAR_CONJUGATIONS_AR = {
    [Tense.PRESENT]: {
        [Pronoun.YO]: "o",
        [Pronoun.TU]: "as",
        [Pronoun.EL]: "a",
        [Pronoun.NOSOTROS]: "amos",
        [Pronoun.ELLOS]: "an",
    },
    [Tense.PRETERITE]: {
        [Pronoun.YO]: "é",
        [Pronoun.TU]: "aste",
        [Pronoun.EL]: "ó",
        [Pronoun.NOSOTROS]: "amos",
        [Pronoun.ELLOS]: "aron",
    },
};
const REGULAR_CONJUGATIONS_ER = {
    [Tense.PRESENT]: {
        [Pronoun.YO]: "o",
        [Pronoun.TU]: "es",
        [Pronoun.EL]: "e",
        [Pronoun.NOSOTROS]: "emos",
        [Pronoun.ELLOS]: "en",
    },
    [Tense.PRETERITE]: {
        [Pronoun.YO]: "í",
        [Pronoun.TU]: "iste",
        [Pronoun.EL]: "ió",
        [Pronoun.NOSOTROS]: "imos",
        [Pronoun.ELLOS]: "ieron",
    },
};
const REGULAR_CONJUGATIONS_IR = {
    [Tense.PRESENT]: {
        [Pronoun.YO]: "o",
        [Pronoun.TU]: "es",
        [Pronoun.EL]: "e",
        [Pronoun.NOSOTROS]: "imos",
        [Pronoun.ELLOS]: "en",
    },
    [Tense.PRETERITE]: {
        [Pronoun.YO]: "í",
        [Pronoun.TU]: "iste",
        [Pronoun.EL]: "ió",
        [Pronoun.NOSOTROS]: "imos",
        [Pronoun.ELLOS]: "ieron",
    },
};

// Irregular verbs without stem changes (Boots don't count)
const IRREGULAR_CONJUGATIONS = {
    "estar": {
        [Tense.PRESENT]: {
            [Pronoun.YO]: "oy",
            [Pronoun.TU]: "ás",
            [Pronoun.EL]: "á",
            [Pronoun.ELLOS]: "án",
        },
    },
    "dar": {
        [Tense.PRESENT]: {
            [Pronoun.YO]: "doy",
        },
        [Tense.PRETERITE]: {
            [Pronoun.YO]: "i",
            [Pronoun.TU]: "iste",
            [Pronoun.EL]: "io",
            [Pronoun.NOSOTROS]: "imos",
            [Pronoun.ELLOS]: "ieron",
        },
    },
    "ver": {
        [Tense.PRESENT]: {
            [Pronoun.YO]: "veo",
        },
        [Tense.PRETERITE]: {
            [Pronoun.YO]: "i",
            [Pronoun.EL]: "io",
        },
    },
    "huir": {
        [Tense.PRETERITE]: {
            [Pronoun.YO]: "i",
        },
    },
}

// Irregular verbs with stem changes (Boots don't count)
const VERY_IRREGULAR_CONJUGATIONS = {
    "ser": {
        [Tense.PRESENT]: {
            [Pronoun.YO]: "soy",
            [Pronoun.TU]: "eres",
            [Pronoun.EL]: "es",
            [Pronoun.NOSOTROS]: "son",
            [Pronoun.ELLOS]: "somos",
        },
        [Tense.PRETERITE]: {
            [Pronoun.YO]: "fui",
            [Pronoun.TU]: "fuiste",
            [Pronoun.EL]: "fue",
            [Pronoun.NOSOTROS]: "fuimos",
            [Pronoun.ELLOS]: "fueron",
        },
    },
    "ir": {
        [Tense.PRESENT]: {
            [Pronoun.YO]: "voy",
            [Pronoun.TU]: "vas",
            [Pronoun.EL]: "va",
            [Pronoun.NOSOTROS]: "vamos",
            [Pronoun.ELLOS]: "van",
        },
        [Tense.PRETERITE]: {
            [Pronoun.YO]: "fui",
            [Pronoun.TU]: "fuiste",
            [Pronoun.EL]: "fue",
            [Pronoun.NOSOTROS]: "fuimos",
            [Pronoun.ELLOS]: "fueron",
        },
    },
    "hacer": {
        [Tense.PRETERITE]: {
            [Pronoun.EL]: "hizo",
        },
    },
    "sé": {
        [Tense.PRESENT]: {
            [Pronoun.YO]: "sé",
        },
    },
}

const BOOT_E_I = {
    from: "e",
    to: "i"
};

const BOOT_E_IE = {
    from: "e",
    to: "ie"
};

const BOOT_I_IE = {
    from: "i",
    to: "ie"
};

const BOOT_O_UE = {
    from: "o",
    to: "ue"
};

const BOOT_O_HUE = {
    from: "o",
    to: "hue"
};

const BOOT_O_ÜE = {
    from: "o",
    to: "üe"
};

const BOOT_U_UE = {
    from: "u",
    to: "ue"
};

const BOOTS = {
    "tener": BOOT_E_IE,
    "abstener": BOOT_E_IE,
    "atener": BOOT_E_IE,
    "contener": BOOT_E_IE,
    "detener": BOOT_E_IE,
    "entretener": BOOT_E_IE,
    "mantener": BOOT_E_IE,
    "retener": BOOT_E_IE,
    "decir": BOOT_E_I,
    "bendecir": BOOT_E_I,
    "maldecir": BOOT_E_I,
    "predecir": BOOT_E_I,
    "contradecir": BOOT_E_I,
    "desdecir": BOOT_E_I,
    "venir": BOOT_E_IE,
    "almorzar": BOOT_O_UE,
    "servir": BOOT_E_I,
    "pedir": BOOT_E_I,
    "dormir": BOOT_O_UE,
    "reír": BOOT_E_I,
    "desleír": BOOT_E_I,
    "engreír": BOOT_E_I,
    "freír": BOOT_E_I,
    "sonreír": BOOT_E_I,
    "poder": BOOT_O_UE,
    "disolver": BOOT_O_UE,
    "doler": BOOT_O_UE,
    "morder": BOOT_O_UE,
    "mover": BOOT_O_UE,
    "morir": BOOT_O_UE,
    "volver": BOOT_O_UE,
    "devolver": BOOT_O_UE,
    "remover": BOOT_O_UE,
    "sentir": BOOT_E_IE,
    "sentarse": BOOT_E_IE,
    "acostarse": BOOT_O_UE,
    "despertarse": BOOT_E_IE,
    "jugar": BOOT_U_UE,
    "querer": BOOT_E_IE,
    "adquirir": BOOT_I_IE,
    "inquirir": BOOT_I_IE,
    "oler": BOOT_O_HUE,
    "desosar": BOOT_O_HUE,
    "avergonzarse": BOOT_O_ÜE,
    "pensar": BOOT_E_IE,
    "entender": BOOT_E_IE,
    "cerrar": BOOT_E_IE,
    "recomendar": BOOT_E_IE,
    "perder": BOOT_E_IE,
    "regar": BOOT_E_IE,
    "fregar": BOOT_E_IE,
    "preferir": BOOT_E_IE,
    "costar": BOOT_O_UE,
    "encontrar": BOOT_O_UE,
    "volar": BOOT_O_UE,
    "repetir": BOOT_E_I,
    "vestir": BOOT_E_I,
    "desvestir": BOOT_E_I,
    "divertir": BOOT_E_IE,
    "despedirse": BOOT_E_I,
};

// Verbs that get a g in yo form, as a dict for inclusion checking
const YO_GO_VERBS = {
    "decir": true,
    "bendecir": true,
    "maldecir": true,
    "predecir": true,
    "contradecir": true,
    "desdecir": true,
    "tener": true,
    "abstener": true,
    "atener": true,
    "contener": true,
    "detener": true,
    "entretener": true,
    "mantener": true,
    "retener": true,
    "caer": true,
    "venir": true,
    "salir": true,
    "oír": true,
    "traer": true,
    "poner": true,
    "hacer": true,
};

// Verbs that get a zc in yo form, as a dict for inclusion checking
const YO_ZCO_VERBS = {
    "agradecer": true,
    "crecer": true,
    "conocer": true,
    "conducir": true,
    "deducir": true,
    "inducir": true,
    "introducir": true,
    "mercer": true,
    "producir": true,
    "reducir": true,
    "reproducir": true,
    "traducir": true,
};

const PRETERITE_JE_CONJUGATIONS = {
    [Pronoun.YO]: "je",
    [Pronoun.TU]: "jiste",
    [Pronoun.EL]: "jo",
    [Pronoun.NOSOTROS]: "jimos",
    [Pronoun.ELLOS]: "jeron",
};

// Verbs that end in je in preterite yo, as a dict for inclusion checking
const PRETERITE_JE_VERBS = {
    "bendecir": true,
    "conducir": true,
    "contradecir": true,
    "decir": true,
    "deducir": true,
    "desdecir": true,
    "inducir": true,
    "introducir": true,
    "maldecir": true,
    "predecir": true,
    "producir": true,
    "reducir": true,
    "reproducir": true,
    "traducir": true,
    "traer": true,
};

const PRETERITE_NORMAL_IRREGULAR_CONJUGATIONS = {
    [Pronoun.YO]: "e",
    [Pronoun.TU]: "iste",
    [Pronoun.EL]: "o",
    [Pronoun.NOSOTROS]: "imos",
    [Pronoun.ELLOS]: "ieron",
};

// Irregular stems in preterite that follow e, iste, o, imos, ieron
const PRETERITE_NORMAL_IRREGULAR_STEMS = {
    "estar": "estuv",
    "tener": "tuv",
    "abstener": "abstuv",
    "atener": "atuv",
    "contener": "contuv",
    "detener": "detuv",
    "entretener": "entretuv",
    "mantener": "mantuv",
    "retener": "retuv",
    "hacer": "hic",
    "poner": "pus",
    "poder": "pud",
    "saber": "sup",
    "querer": "quis",
    "venir": "vin",
}

// Weights of each tense (total = bag size)
// Prime bag sizes are preferable to minimize overlap of different bags being
// restocked (Be like cicadas)
// Current size: 23
const TENSE_WEIGHTS = {
    [Tense.PRESENT]: 5,
    [Tense.PRETERITE]: 18,
}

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
}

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

const REFLEXIVE_PRONOUNS = {
    [Pronoun.YO]: "me",
    [Pronoun.TU]: "te",
    [Pronoun.EL]: "se",
    [Pronoun.NOSOTROS]: "nos",
    [Pronoun.ELLOS]: "se",
}

let tenseBag = [];
let pronounBag = [];
let verbCategoryBags = [];
let verbBags = [];

// Verbs categorized by regularity for each tense
// Also functions as weights (all weights are 1)
const VERB_CATEGORIES = generateVerbCategories();

let currentVerb;
let currentTense;
let currentPronoun;

let stage = Stage.RESET;

window.onload = start;

function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
}

function removeAt(list, index) {
    for (let i = index; i < list.length; i++) {
        list[i] = list[i + 1];
    }

    list.pop();
}

function remove(list, item) {
    for (let i = list.length - 1; i >= 0; i--) {
        if (list[i] == item) {
            removeAt(list, i);
            return;
        }
    }
}

function shuffle(list) {
    for (let i = 0; i < list.length - 1; i++) {
        let j = Math.floor(Math.random() * (list.length - i)) + i;

        let temp = list[j];

        list[j] = list[i];
        list[i] = temp;
    }
}

function endsWithVowel(string) {
    return (/[aeiouáéíóúü]$/.test(string));
}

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

function getVerbEnding(verb) {
    if (verb.endsWith("ar") || verb.endsWith("ár")) {
        return "ar";
    } else if (verb.endsWith("er") || verb.endsWith("ér")) {
        return "er";
    } else if (verb.endsWith("ir") || verb.endsWith("ír")) {
        return "ir";
    }

    return verb.slice(verb.length - 2);
}

function hasSpecialConjugationAnyPronoun(specialList, verb, tense) {
    if (!(verb in specialList)) {
        return false;
    }
    
    return tense in specialList[verb];
}

function hasSpecialConjugation(specialList, verb, tense, pronoun) {
    if (!hasSpecialConjugationAnyPronoun(specialList, verb, tense)) {
        return false;
    }

    return pronoun in specialList[verb][tense];
}

function hasSpecialConjugationYoOnly(specialList, verb, tense) {
    if (!hasSpecialConjugation(specialList, verb, tense, Pronoun.YO)) {
        return false;
    }

    for (i = Pronoun.TU; i < ALL_PRONOUNS.length; i++) {
        if (hasSpecialConjugation(specialList, verb, tense, i)) {
            return false;
        }
    }
    
    return true;
}

function subLast(string, from, to) {
    let subPos = string.lastIndexOf(from);
    return string.slice(0, subPos) + to + string.slice(subPos + from.length);
}

function generateVerbCategories() {
    let categories = [];

    for (let i = 0; i < ALL_TENSES.length; i++) {
        categories.push({});

        verbCategoryBags.push([]);
        verbBags.push({});

        categories[i]["boots"] = {};
        categories[i]["irregulars"] = {};
        categories[i]["regulars"] = {};

        verbBags[i]["boots"] = [];
        verbBags[i]["irregulars"] = [];
        verbBags[i]["regulars"] = [];

        if (i == Tense.PRESENT || i == Tense.PRETERITE) {
            categories[i]["yo irregulars"] = {};
            verbBags[i]["yo irregulars"] = [];
        }

        for (ogVerb in DEFINITIONS) {
            let verb = ogVerb;

            if (verb.endsWith("se")) {
                verb = verb.slice(0, -2);
            }

            let isIrregular = hasSpecialConjugationAnyPronoun(
                    IRREGULAR_CONJUGATIONS, verb, i);
            let isVeryIrregular = hasSpecialConjugationAnyPronoun(
                    VERY_IRREGULAR_CONJUGATIONS, verb, i);
            
            if (isIrregular && hasSpecialConjugationYoOnly(
                    IRREGULAR_CONJUGATIONS, verb, i)) {
                categories[i]["yo irregulars"][ogVerb] = 1;
                isIrregular = false;
            } else if (isVeryIrregular && hasSpecialConjugationYoOnly(
                    VERY_IRREGULAR_CONJUGATIONS, verb, i)) {
                categories[i]["yo irregulars"][ogVerb] = 1;
                isVeryIrregular = false;
            }
                
            if (i == Tense.PRESENT) {
                if (verb in YO_GO_VERBS || verb in YO_ZCO_VERBS) {
                    categories[i]["yo irregulars"][ogVerb] = 1;
                }
                if (verb.endsWith("uir") || verb.endsWith("üir")
                        || verb.endsWith("aír") || verb.endsWith("oír")) {
                    isIrregular = true;
                }
            } else if (i == Tense.PRETERITE) {
                if (verb in PRETERITE_JE_VERBS
                        || verb in PRETERITE_NORMAL_IRREGULAR_STEMS) {
                    isVeryIrregular = true;
                } else if (verb.endsWith("car") || verb.endsWith("gar")
                        || verb.endsWith("zar")) {
                    categories[i]["yo irregulars"][ogVerb] = 1;
                } else if (verb.endsWith("ñer") || verb.endsWith("ller")
                        || verb.endsWith("ñir") || verb.endsWith("llir")) {
                    isIrregular = true;
                }
            }

            if (isIrregular || isVeryIrregular) {
                categories[i]["irregulars"][ogVerb] = 1;
            } else if (verb in BOOTS) {
                categories[i]["boots"][ogVerb] = 1;
            } else {
                categories[i]["regulars"][ogVerb] = 1;
            }
        }
    }

    return categories;
}

function newVerbConjugation() {
    let pronounName = pickFromBag(pronounBag, PRONOUN_WEIGHTS);
    currentPronoun = PRONOUN_OF_NAME[pronounName];

    currentTense = parseInt(pickFromBag(tenseBag, TENSE_WEIGHTS));

    let categoryWeights = VERB_CATEGORY_WEIGHTS[currentTense];
    let categoryBag = verbCategoryBags[currentTense];

    let verbCategory = pickFromBag(categoryBag, categoryWeights);

    if (verbCategory === "yo irregulars") {
        currentPronoun = Pronoun.YO;
        pronounName = "Yo";
    }

    let verbBag = verbBags[currentTense][verbCategory];
    let verbWeights = VERB_CATEGORIES[currentTense][verbCategory];

    currentVerb = pickFromBag(verbBag, verbWeights);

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

function getConjugation(verb, tense, pronoun) {
    let isReflexive = verb.endsWith("se");
    let pronouns = "";

    if (isReflexive) {
        verb = verb.slice(0, -2);
        pronouns = REFLEXIVE_PRONOUNS[pronoun] + " ";
    }

    if (hasSpecialConjugation(VERY_IRREGULAR_CONJUGATIONS, verb, tense,
            pronoun)) {
        return pronouns + VERY_IRREGULAR_CONJUGATIONS[verb][tense][pronoun];
    }

    let stem = verb.slice(0, -2);
    let ending = getVerbEnding(verb);

    if (verb in BOOTS) {
        let boot = BOOTS[verb];

        if (tense == Tense.PRESENT) {
            if (pronoun == Pronoun.YO && verb in YO_GO_VERBS) {
                if (boot.to.length == 1) {
                    stem = subLast(stem, boot.from, boot.to);
                }
            } else if (pronoun != Pronoun.NOSOTROS) {
                stem = subLast(stem, boot.from, boot.to);
            }
        } else if (tense == Tense.PRETERITE && ending == "ir") {
            if (pronoun == Pronoun.EL || pronoun == Pronoun.ELLOS) {
                stem = subLast(stem, boot.from, boot.to.slice(0, 1))
            }
        }
    }

    if (tense == Tense.PRESENT && pronoun == Pronoun.YO) {
        if (verb in YO_GO_VERBS) {
            if (stem.endsWith("c")) {+ "g"
                stem = stem.slice(0, -1) + "g";
            } else if (endsWithVowel(stem)) {
                stem += "ig";
            } else {
                stem += "g";
            }
        } else if (verb in YO_ZCO_VERBS) {
            stem = stem.slice(0, -1) + "zc";
        }
    } else if (tense == Tense.PRETERITE) {
        if (verb in PRETERITE_JE_VERBS) {
            if (stem.endsWith("dec")) {
                stem = stem.slice(0, -2) + "i";
            } else if (stem.endsWith("c")) {
                stem = stem.slice(0, -1);
            }

            return pronouns + stem + PRETERITE_JE_CONJUGATIONS[pronoun];
        } else if (verb in PRETERITE_NORMAL_IRREGULAR_STEMS) {
            stem = PRETERITE_NORMAL_IRREGULAR_STEMS[verb];

            return pronouns + stem
                    + PRETERITE_NORMAL_IRREGULAR_CONJUGATIONS[pronoun];
        } else if (stem.endsWith("ñ") || stem.endsWith("ll")
                && (ending == "er" || ending == "ir")) {
            if(pronoun == Pronoun.EL) {
                return stem + "ó";
            } else if(pronoun == Pronoun.ELLOS) {
                return stem + "endo";
            }
        }
    }

    if (hasSpecialConjugation(IRREGULAR_CONJUGATIONS, verb, tense, pronoun)) {
        return pronouns + stem + IRREGULAR_CONJUGATIONS[verb][tense][pronoun];
    }

    if (ending == "ar") {
        if (tense == Tense.PRETERITE && pronoun == Pronoun.YO) {
            if (stem.endsWith("c")) {
                stIRREGULAem = stem.slice(0, -1) + "qu";
            } else if (stem.endsWith("g")) {
                stem += "u";
            } else if (stem.endsWith("z")) {
                stem = stem.slice(0, -1) + "c";
            }
        }

        return pronouns + stem + REGULAR_CONJUGATIONS_AR[tense][pronoun];
    } else if (ending == "er") {
        if (tense == Tense.PRETERITE && endsWithVowel(stem)) {
            if (pronoun == Pronoun.TU) {
                return pronouns + stem + "íste";
            } else if (pronoun == Pronoun.EL) {
                return pronouns + stem + "yó";
            } else if (pronoun == Pronoun.NOSOTROS) {
                return pronouns + stem + "ímos";
            } else if (pronoun == Pronoun.ELLOS) {
                return pronouns + stem + "yeron";
            }
        }

        return pronouns + stem + REGULAR_CONJUGATIONS_ER[tense][pronoun];
    } else if (ending == "ir") {
        if (tense == Tense.PRETERITE && endsWithVowel(stem)) {
            if (pronoun == Pronoun.TU && stem.endsWith("ír")) {
                return pronouns + stem + "íste";
            } else if (pronoun == Pronoun.EL) {
                if (stem.endsWith("i")) {
                    return pronouns + stem + "o";
                }
                else {
                    return pronouns + stem + "yó";
                }
            } else if (pronoun == Pronoun.NOSOTROS && stem.endsWith("ír")) {
                return pronouns + stem + "ímos";
            } else if (pronoun == Pronoun.ELLOS) {
                if (stem.endsWith("i")) {
                    return pronouns + stem + "eron";
                }
                else {
                    return pronouns + stem + "yeron";
                }
            }
        } else if (tense == Tense.PRESENT && endsWithVowel(stem)) {
            if (pronoun == Pronoun.NOSOTROS) {
                if (verb.endsWith("ír")) {
                    return pronouns + stem + "ímos";
                }
            }
            else {
                if (stem.endsWith("i")) {
                    stem = stem.slice(0, -1) + "í";
                } else if (endsWithVowel(stem) && !stem.endsWith("í")) {
                    stem += "y";
                }
            }
        }
        
        return pronouns + stem + REGULAR_CONJUGATIONS_IR[tense][pronoun];
    }

    console.log("Couldn't match verb ending");
    return "ERROR";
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