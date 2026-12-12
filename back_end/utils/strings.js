function endsWithVowel(string) {
    return (/[aeiouáéíóúü]$/.test(string));
}

function subLast(string, from, to) {
    let subPos = string.lastIndexOf(from);
    return string.slice(0, subPos) + to + string.slice(subPos + from.length);
}

module.exports = { endsWithVowel, subLast }