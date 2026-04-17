// this function makes a number count from 0 up to the final answer
function animateValue(elementId, finalValue) {
  // start counting at 0
  let currentNumber = 0;

  // find the html element by its id
  let element = document.getElementById(elementId);

  // make a timer that runs every 50 milliseconds
  let timer = setInterval(function () {
    // if the current number reaches the final value, stop the timer
    if (currentNumber >= finalValue) {
      clearInterval(timer);
      element.textContent = finalValue;
    } else {
      // show the current number on the screen
      element.textContent = currentNumber;

      // add 1 each time until it reaches the final value
      currentNumber = currentNumber + 1;
    }
  }, 50);
}

// this function runs when the button is clicked
function calculateChange() {
  // get the amount due from the input box
  let amountDue = parseFloat(document.getElementById("amount-due").value);

  // get the amount received from the input box
  let amountReceived = parseFloat(document.getElementById("amount-received").value);

  // make sure the user typed valid numbers
  if (isNaN(amountDue) || isNaN(amountReceived) || amountReceived < amountDue) {
    alert("Please enter valid numbers nerd!");
    return;
  }

  // subtract to find the total change due
  let totalChange = amountReceived - amountDue;

  // convert dollars to cents so the math is easier
  let cents = Math.round(totalChange * 100);

  // save a copy of cents for the original required test outputs
  let testCents = cents;

  // find how many 20 dollar bills fit into the change
  let twenties = Math.floor(cents / 2000);
  cents = cents % 2000;

  // find how many 10 dollar bills fit into the change
  let tens = Math.floor(cents / 1000);
  cents = cents % 1000;

  // find how many 5 dollar bills fit into the change
  let fives = Math.floor(cents / 500);
  cents = cents % 500;

  // find how many 2 dollar bills fit into the change
  let twos = Math.floor(cents / 200);
  cents = cents % 200;

  // find how many 1 dollar bills fit into the change
  let ones = Math.floor(cents / 100);
  cents = cents % 100;

  // find how many quarters fit into the remaining cents
  let bonusQuarters = Math.floor(cents / 25);
  cents = cents % 25;

  // find how many dimes fit into the remaining cents
  let bonusDimes = Math.floor(cents / 10);
  cents = cents % 10;

  // find how many nickels fit into the remaining cents
  let bonusNickels = Math.floor(cents / 5);
  cents = cents % 5;

  // whatever is left becomes pennies
  let bonusPennies = cents;

  // find how many dollars fit into the total change
  let dollars = Math.floor(testCents / 100);
  testCents = testCents % 100;

  // find how many quarters fit into the leftover cents
  let quarters = Math.floor(testCents / 25);
  testCents = testCents % 25;

  // find how many dimes fit into the leftover cents
  let dimes = Math.floor(testCents / 10);
  testCents = testCents % 10;

  // find how many nickels fit into the leftover cents
  let nickels = Math.floor(testCents / 5);
  testCents = testCents % 5;

  // whatever is left becomes pennies
  let pennies = testCents;

  // show the required results for the tests
  document.getElementById("dollars-output").textContent = dollars;
  document.getElementById("quarters-output").textContent = quarters;
  document.getElementById("dimes-output").textContent = dimes;
  document.getElementById("nickels-output").textContent = nickels;
  document.getElementById("pennies-output").textContent = pennies;

  // animate the bill outputs
  animateValue("twenties-output", twenties);
  animateValue("tens-output", tens);
  animateValue("fives-output", fives);
  animateValue("twos-output", twos);
  animateValue("ones-output", ones);

  // animate the bonus coin outputs
  animateValue("bonus-quarters-output", bonusQuarters);
  animateValue("bonus-dimes-output", bonusDimes);
  animateValue("bonus-nickels-output", bonusNickels);
  animateValue("bonus-pennies-output", bonusPennies);

  // show the total change due at the bottom
  document.getElementById("total-change-due").textContent =
    "Total Change Due: $" + totalChange.toFixed(2);
}

// connect the button to the calculate function
document.getElementById("calculate-change").addEventListener("click", calculateChange);