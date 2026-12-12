const fs = require("fs");
const path = require('path');

const processes = require('../processes/processes');

const DEFINITIONS_PATH = path.join(__dirname, '../data/definitions.json');

const DEFINITIONS = JSON.parse(fs.readFileSync(DEFINITIONS_PATH));

processes.register("/definitions/", (req, res) => {
    const requestedVerb = req.url.slice(13);

    if (requestedVerb in DEFINITIONS) {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`<h1>${DEFINITIONS[requestedVerb]}</h1>`);
    } else {
        throw404(res);
    }
});

exports.getDefinition = (verb) => {
    if (!verb in DEFINITIONS) {
        return [];
    }
    
    return DEFINITIONS[verb];
};