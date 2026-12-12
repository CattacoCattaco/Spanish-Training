const fs = require("fs");
const path = require('path');

const processes = require('../processes/processes');

const DEFINITIONS_PATH = path.join(__dirname, '../data/definitions.json');

const DEFINITIONS = JSON.parse(fs.readFileSync(DEFINITIONS_PATH));

processes.register("/definitions/", (req, res) => {
    const requestedVerb = req.url.slice(13);

    if (requestedVerb in DEFINITIONS) {
        processes.returnAsJson(res, DEFINITIONS[requestedVerb]);
    } else {
        processes.throw404(res);
    }
});

module.exports = { DEFINITIONS };