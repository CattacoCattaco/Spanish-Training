const http = require("http");
const url = require('url');
const fs = require("fs");
const path = require('path');
require("dotenv").config();

const PORT = process.env.PORT || 8008;
const CERT_DIR = process.env.CERT_DIR || "../certificate/";

let callbacks = {};

function register (url, callback) {
    callbacks[url] = callback;
}

// // Path to your SSL/TLS certificate and key
// const sslOptions = {
//     key: fs.readFileSync(path.join(__dirname, CERT_DIR + 'key.pem')),
//     cert: fs.readFileSync(path.join(__dirname, CERT_DIR + 'cert.pem')),
//     // Enable all security features
//     minVersion: 'TLSv1.2',
//     // Recommended security settings
//     secureOptions: require('constants').SSL_OP_NO_SSLv3 |
//             require('constants').SSL_OP_NO_TLSv1 |
//             require('constants').SSL_OP_NO_TLSv1_1
// };

function returnAsJson(res, data) {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(data));
}

function returnPlainText(res, string) {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(string);
}

function throw400(res) {
    res.writeHead(400, { 'Content-Type': 'text/html' });
    res.end('<h1>400 Invalid Request :(</h1>');
}

function throw404(res) {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<h1>404 Page Not Found :(</h1>');
}

const server = http.createServer((req, res) => {
    // Security headers
    res.setHeader('Strict-Transport-Security',
            'max-age=31536000; includeSubDomains');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Access-Control-Allow-Origin', process.env.CORS_ALLOW_LIST);

    if (!req.url) {
        throw404(res);
    }
    
    const parsedURL = url.parse(req.url, true);
    const pathname = parsedURL.pathname;

    if (pathname in callbacks) {
        callbacks[pathname](req, res);
    } else {
        throw404(res);
    }
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`server started on port ${PORT}`);
});

module.exports = {
    register,
    returnAsJson,
    returnPlainText,
    throw400,
    throw404,
};