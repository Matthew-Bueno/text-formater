// UPPERCASE - makes all letters uppercase
function uppercase(){
let inputValue = document.getElementById("outputText").value;
document.getElementById("output").innerHTML = inputValue.toUpperCase()
}

// lowercase() - makes the letters lowercase
function lowercase(){
let inputValue = document.getElementById("outputText").value;
document.getElementById("output").innerHTML = inputValue.toLowerCase()
}

// capitalize() - makes the letter of the first words capitalize
function capitalize(){
let inputValue = document.getElementById("outputText").value.split(" ").map(w => w.charAt(0).toUpperCase() + w.substring(1)); // ['hello','world']
document.getElementById("output").innerHTML = inputValue
}

// removeExtraSpaces() - removes the extra spaces
function removeExtraSpaces(){
let inputValue = document.getElementById("outputText").value;
document.getElementById("output").innerHTML = inputValue.trim()
}

// replaceWords() - replaces the word
function replaceWords(){
let inputValue = document.getElementById("outputText").value;

let replaceWord = prompt("Word you want to replace?");// prompt word to replace
let newWord = prompt("What do you want it to say?");//prompt word to replace it with

document.getElementById("output").innerHTML = inputValue.replace(replaceWord, newWord);

}
// countCharacters() - count how many characters there are
function countCharacters(){
let inputValue = document.getElementById("outputText").value;
document.getElementById("output").innerHTML = inputValue.length;
}