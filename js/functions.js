
// RANDOM NUMBER GENERATOR //
function generateRandomNumber(min, max) {
  const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
  return randomNumber;
}

// EVEN OR ODD NUMBER CHECKER //
function isEven(numberToCheck) {
  const result = numberToCheck % 2 === 0;
  return result;
}

// PALINDROME CHECKER //
function isPalindrome(word) {
  for (let i = 0; i < word.length / 2; i++) {

    if (word[i] !== word[word.length - 1 - i]) {
      return false;
      } else { 
      return true;
    }
  }
}
