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
};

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
};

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

// Endings of below verbs (including the j)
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

// Endings of below verbs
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
};

const REFLEXIVE_PRONOUNS = {
    [Pronoun.YO]: "me",
    [Pronoun.TU]: "te",
    [Pronoun.EL]: "se",
    [Pronoun.NOSOTROS]: "nos",
    [Pronoun.ELLOS]: "se",
};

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

module.exports = {
    Pronoun,
    PRONOUN_NAMES,
    PRONOUN_OF_NAME,
    ALL_PRONOUNS,
    Tense,
    TENSE_NAMES,
    ALL_TENSES,
    REGULAR_CONJUGATIONS_AR,
    REGULAR_CONJUGATIONS_ER,
    REGULAR_CONJUGATIONS_IR,
    IRREGULAR_CONJUGATIONS,
    VERY_IRREGULAR_CONJUGATIONS,
    BOOTS,
    YO_GO_VERBS,
    YO_ZCO_VERBS,
    PRETERITE_JE_CONJUGATIONS,
    PRETERITE_JE_VERBS,
    PRETERITE_NORMAL_IRREGULAR_CONJUGATIONS,
    PRETERITE_NORMAL_IRREGULAR_STEMS,
    REFLEXIVE_PRONOUNS,
    getVerbEnding,
    hasSpecialConjugation,
    hasSpecialConjugationAnyPronoun,
    hasSpecialConjugationYoOnly,
}