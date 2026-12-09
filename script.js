const budgetForm = document.getElementById("budget-form");
const incomeInput = document.getElementById("income");
const rentInput = document.getElementById("rent");
const entryDropdown = document.getElementById("entry-dropdown");
const addEntryButton = document.getElementById("add-entry");
const clearButton = document.getElementById("clear");
const output = document.getElementById("output");
let isError = false;

function cleanInputString(str) {
  const regex = /[+-\s]/g;
  return str.replace(regex, "");
}

function isInvalidInput(str) {
  const regex = /\d+e\d+/i;
  return str.match(regex);
}

function addEntry() {
  const targetInputContainer = document.querySelector(
    `#${entryDropdown.value} .input-container`
  );
  const entryNumber =
    targetInputContainer.querySelectorAll('input[type="text"]').length + 1;
  const HTMLString = `
    <label for="${entryDropdown.value}-${entryNumber}-name">Entry ${entryNumber} Name</label>
    <input type="text" id="${entryDropdown.value}-${entryNumber}-name" placeholder="Name" />
    <label for="${entryDropdown.value}-${entryNumber}-amount">Entry ${entryNumber} Amount</label>
    <input
      type="number"
      min="0"
      id="${entryDropdown.value}-${entryNumber}-amount"
      placeholder="Amount"
    />`;
  targetInputContainer.insertAdjacentHTML("beforeend", HTMLString);
}

function calculateBudget(e) {
  e.preventDefault();
  isError = false;

  const foodNumberInputs = document.querySelectorAll("#food input[type='number']");
  const utilitiesNumberInputs = document.querySelectorAll("#utilities input[type='number']");
  const entertainmentNumberInputs = document.querySelectorAll("#entertainment input[type='number']");
  const otherIncomeNumberInputs = document.querySelectorAll("#other-income input[type='number']");

  const foodTotal = getTotalFromInputs(foodNumberInputs);
  const utilitiesTotal = getTotalFromInputs(utilitiesNumberInputs);
  const entertainmentTotal = getTotalFromInputs(entertainmentNumberInputs);
  const otherIncomeTotal = getTotalFromInputs(otherIncomeNumberInputs);
  const baseIncome = getTotalFromInputs([incomeInput]);
  const baseRent = getTotalFromInputs([rentInput]);

  if (isError) {
    return;
  }

  const income = baseIncome + otherIncomeTotal;
  const expenses = baseRent + foodTotal + utilitiesTotal + entertainmentTotal;
  const netRemaining = income - expenses;
  const statusText = netRemaining < 0
    ? `$${Math.abs(netRemaining)} Deficit`
    : `$${netRemaining} Surplus`;
  const statusClass = netRemaining < 0 ? "deficit" : "surplus";

  output.innerHTML = `
    <span class="${statusClass}">${statusText}</span>
    <hr>
    <p>$${income} Total Income</p>
    <p>$${expenses} Total Expenses</p>
  `;

  output.classList.remove("hide");
}

function getTotalFromInputs(list) {
  let total = 0;

  for (const item of list) {
    const currVal = cleanInputString(item.value);
    const invalidInputMatch = isInvalidInput(currVal);

    if (invalidInputMatch) {
      alert(`Invalid Input: ${invalidInputMatch[0]}`);
      isError = true;
      return null;
    }
    total += Number(currVal);
  }
  return total;
}

function clearForm() {
  const inputContainers = Array.from(document.querySelectorAll(".input-container"));

  for (const container of inputContainers) {
    container.innerHTML = "";
  }

  incomeInput.value = "";
  rentInput.value = "";
  output.innerText = "";
  output.classList.add("hide");
}

addEntryButton.addEventListener("click", addEntry);
budgetForm.addEventListener("submit", calculateBudget);
clearButton.addEventListener("click", clearForm);
