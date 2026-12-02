const QUESTION_INPUT = document.getElementById("question-input")

function checkAnswer() {
    if (QUESTION_INPUT.value.toLowerCase() === "estoy") {
        console.log("Correct");
    }
    else {
        console.log("Incorrect");
    }

    // Don't do what the submit button wants. It's wrong!!!!!
    return false;
}