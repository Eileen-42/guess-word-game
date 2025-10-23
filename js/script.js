console.log('anything');
const guessedLetters = document.querySelector(".guessed-letters"); 
const button = document.querySelector(".guess");
const letterInput = document.querySelector(".letter"); 
const wordInProgress = document.querySelector(".word-in-progress");
const remainingGuessesElement = document.querySelector(".remiaining"); 
const remainingGuessesSpan = document.querySelector(".remaining span"); 
const message = document.querySelector(".message"); 
const playAgainButton = document.querySelector(".play-agian");

/*may delete this later*/
const word = "magnolia";

//displays "●" as placeholders for word's letters//
const placeholder = function (word) {  
    const placeholderLetters = [];     
    for (const letter of word) {       
    console.log(letter);               
    placeholderLetters.push("●");      
    }
    wordInProgress.innerText = placeholderLetters.join(""); 
    };

placeholder(word);

button.addEventListener("click", function (e) {
    e.preventDefault();
    const input = letterInput.value;
    console.log(input);
    letterInput.value = "";
});




//Add an event listener for when a player clicks the Guess button. In the callback function, 
//add a parameter for the event: e.

//Because you’re working with a form, you want to prevent the default behavior of clicking a button, 
//the form submitting, and then reloading the page. To prevent this reloading behavior, add this line 
//of code at the top of the callback function: e.preventDefault();.

//Create and name a variable to capture the value of the input. Log out the value of the 
//variable capturing the input. Then, empty the value of the input. You should see the letter 
//you enter into the input field in the console when the Guess button is clicked. 

//In the command line, add and commit your changes. Push the changes up to GitHub. C
//opy the link to your repo and submit it below. Part 1 of the project is done! 😀//