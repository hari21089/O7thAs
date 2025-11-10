// Get input values function
function getValues() {
  let firstNo = parseFloat(document.getElementById("firstNo").value);
  let secondNo = parseFloat(document.getElementById("secondNo").value);
  return { firstNo, secondNo };
}

// Addition                                                                                         
function add() {
  let { firstNo, secondNo } = getValues();
  document.getElementById("answer").innerText = firstNo + secondNo;
}

// Subtraction
function subtract() {
  let { firstNo, secondNo } = getValues();
  document.getElementById("answer").innerText = firstNo - secondNo;
}

// Multiplication
function multiply() {
  let { firstNo, secondNo } = getValues();
  document.getElementById("answer").innerText = firstNo * secondNo;
}

// Division
function divide() {
  let { firstNo, secondNo } = getValues();
  if (secondNo === 0) {
    document.getElementById("answer").innerText = "Error (Divide by 0)";
  } else {
    document.getElementById("answer").innerText = firstNo / secondNo;
  }
}

// Square
function square() {
  let firstNo = parseFloat(document.getElementById("firstNo").value);
  document.getElementById("answer").innerText = firstNo * firstNo;
}

// Cube
function cube() {
  let firstNo = parseFloat(document.getElementById("firstNo").value);
  document.getElementById("answer").innerText = firstNo * firstNo * firstNo;
}


