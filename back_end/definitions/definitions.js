const url = require('url');
const fs = require("fs");
const path = require('path');

const processes = require('../processes/processes');
const { queryObjects } = require('v8');
const { isContext } = require('vm');

const DEFINITIONS_PATH = path.join(__dirname, '../data/definitions.json');

const DEFINITIONS = JSON.parse(fs.readFileSync(DEFINITIONS_PATH));

processes.register("/definition", (req, res) => {
    const parsedURL = url.parse(req.url, true);
    const query = parsedURL.query;

    if (!"verb" in query) {
        processes.throw400(res);
    }

    const requestedVerb = query.verb;

    if (requestedVerb in DEFINITIONS) {
        processes.returnAsJson(res, DEFINITIONS[requestedVerb]);
    } else {
        processes.throw404(res);
    }
});

processes.register("/check-definition", (req, res) => {
    const parsedURL = url.parse(req.url, true);
    const query = parsedURL.query;

    if (!("verb" in query && "guesses" in query && query.verb in DEFINITIONS)) {
        processes.throw400(res);
    }

    let definitions = DEFINITIONS[query.verb];

    let guesses = query.guesses;
    guesses = guesses.replaceAll(/,\s*/g, ",").replaceAll("to ", "").split(",");

    let correctAnswer = "";

    let isCorrect = true;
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

    if (isCorrect) {
        processes.returnAsJson(res, {
            isCorrect: true,
            correctAnswer: correctAnswer,
        });
    } else {
        processes.returnAsJson(res, {
            isCorrect: false,
            correctAnswer: correctAnswer,
        });
    }
});

module.exports = { DEFINITIONS };