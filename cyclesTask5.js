let sumSteps = 0;

while (true) {
  let steps = prompt("Введіть кількість кроків");

  if (steps === "стоп" || steps === null) {
    break;
  } else {
    steps = Number(steps);
    sumSteps += steps;
  }
}

console.log("sumSteps :>> ", sumSteps);
