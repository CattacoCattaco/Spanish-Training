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

module.exports = { pickRandom, removeAt, remove, shuffle };