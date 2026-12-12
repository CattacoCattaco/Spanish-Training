const {
    Tense,
    IRREGULAR_CONJUGATIONS,
    VERY_IRREGULAR_CONJUGATIONS,
    BOOTS,
    YO_GO_VERBS,
    YO_ZCO_VERBS,
    PRETERITE_JE_VERBS,
    PRETERITE_NORMAL_IRREGULAR_STEMS,
    hasSpecialConjugationAnyPronoun,
    hasSpecialConjugationYoOnly,
} = require('./conjugation_rules');
const { DEFINITIONS } = require('../definitions/definitions')

// Verbs categorized by regularity for each tense
// Also functions as weights (all weights are 1)
const VERB_CATEGORIES = generateVerbCategories();

function generateVerbCategories() {
    let categories = [];

    for (tenseName in Tense) {
        let tense = Tense[tenseName];

        categories.push({});

        categories[tense]["boots"] = {};
        categories[tense]["irregulars"] = {};
        categories[tense]["regulars"] = {};

        if (tense == Tense.PRESENT || tense == Tense.PRETERITE) {
            categories[tense]["yo irregulars"] = {};
        }

        for (ogVerb in DEFINITIONS) {
            let verb = ogVerb;

            if (verb.endsWith("se")) {
                verb = verb.slice(0, -2);
            }

            let isIrregular = hasSpecialConjugationAnyPronoun(
                    IRREGULAR_CONJUGATIONS, verb, tense);
            let isVeryIrregular = hasSpecialConjugationAnyPronoun(
                    VERY_IRREGULAR_CONJUGATIONS, verb, tense);
            
            if (isIrregular && hasSpecialConjugationYoOnly(
                    IRREGULAR_CONJUGATIONS, verb, tense)) {
                categories[tense]["yo irregulars"][ogVerb] = 1;
                isIrregular = false;
            } else if (isVeryIrregular && hasSpecialConjugationYoOnly(
                    VERY_IRREGULAR_CONJUGATIONS, verb, tense)) {
                categories[tense]["yo irregulars"][ogVerb] = 1;
                isVeryIrregular = false;
            }
                
            if (tense == Tense.PRESENT) {
                if (verb in YO_GO_VERBS || verb in YO_ZCO_VERBS) {
                    categories[tense]["yo irregulars"][ogVerb] = 1;
                }
                if (verb.endsWith("uir") || verb.endsWith("üir")
                        || verb.endsWith("aír") || verb.endsWith("oír")) {
                    isIrregular = true;
                }
            } else if (tense == Tense.PRETERITE) {
                if (verb in PRETERITE_JE_VERBS
                        || verb in PRETERITE_NORMAL_IRREGULAR_STEMS) {
                    isVeryIrregular = true;
                } else if (verb.endsWith("car") || verb.endsWith("gar")
                        || verb.endsWith("zar")) {
                    categories[tense]["yo irregulars"][ogVerb] = 1;
                } else if (verb.endsWith("ñer") || verb.endsWith("ller")
                        || verb.endsWith("ñir") || verb.endsWith("llir")) {
                    isIrregular = true;
                }
            }

            if (isIrregular || isVeryIrregular) {
                categories[tense]["irregulars"][ogVerb] = 1;
            } else if (verb in BOOTS) {
                categories[tense]["boots"][ogVerb] = 1;
            } else {
                categories[tense]["regulars"][ogVerb] = 1;
            }
        }
    }

    return categories;
}

module.exports = { VERB_CATEGORIES }