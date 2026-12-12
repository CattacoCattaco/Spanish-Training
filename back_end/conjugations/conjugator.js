const url = require('url');

const processes = require('../processes/processes');
const {
    Pronoun,
    Tense,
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
} = require('./conjugation_rules');
const { endsWithVowel, subLast } = require('../utils/strings');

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

processes.register("/conjugate", (req, res) => {
    const parsedURL = url.parse(req.url, true);
    const query = parsedURL.query;

    if (!("pronoun" in query && "tense" in query && "verb" in query)) {
        processes.throw400(res);
    }

    let pronoun = query.pronoun;
    let tense = query.tense;
    let verb = query.verb;

    processes.returnPlainText(res, getConjugation(verb, tense, pronoun));
})