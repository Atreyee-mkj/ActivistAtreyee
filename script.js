// Pet Name Generator

let petButton = document.getElementById("nameBtn");

if (petButton) {
  petButton.addEventListener("click", generateName);
}

function generateName() {

  let name = document.getElementById("userName").value;
  let result = document.getElementById("result");

  if (name.length <= 3) {
    result.innerHTML = "Tiny Peanut!";
  }

  else if (name.length <= 6) {
    result.innerHTML = "Happy Paws!";
  }

  else {
    result.innerHTML = "Captain Whiskers!";
  }

}


// Letter Generator

let letterButton = document.getElementById("letterBtn");

if (letterButton) {
  letterButton.addEventListener("click", generateLetter);
}

function generateLetter() {

  let name = document.getElementById("userName").value;
  let letter = document.getElementById("letter");

  if (name == "") {

    letter.innerHTML = "Please enter your name!";

  }

  else {

    letter.innerHTML =
      "Dear Community Leader,<br><br>" +

      "My name is <b>" + name + "</b>. I care deeply about the well-being of animals and believe they deserve protection from cruelty and neglect.<br><br>" +

      "Please support stronger animal welfare laws, protect wildlife habitats, and help local animal shelters.<br><br>" +

      "Thank you for your time and consideration.<br><br>" +

      "Sincerely,<br>" + name;

  }

}
