const url = require('url');
const fs = require("fs");
const path = require('path');

const processes = require('../processes/processes');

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

module.exports = { DEFINITIONS };