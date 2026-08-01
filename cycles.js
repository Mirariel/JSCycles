let val = 25;

for (val; val >= 0; val--) {
  console.log("val :>> ", val);
}

console.log("\n");

val = 25;

while (val >= 0) {
  console.log("val :>> ", val);
  val--;
}

console.log("\n");

val = 25;

do {
  console.log("val :>> ", val);
  val--;
} while (val >= 0);

console.log("---------------------------------------");

for (val = 10; val <= 50; val += 5) {
  console.log("val :>> ", val);
}

console.log("\n");

val = 10;

while (val <= 50) {
  console.log("val :>> ", val);
  val += 5;
}

console.log("\n");

val = 10;

do {
  console.log("val :>> ", val);
  val += 5;
} while (val <= 50);

console.log("---------------------------------------");

let userVal1 = Number(prompt("VALUE 1:"));
let userVal2 = Number(prompt("VALUE 2:"));

let order = Number(
  prompt(
    "Оберіть тип циклу \n 1 - Цикл for\n 2 - Цикл while \n 3 - Цикл do while",
  ),
);

if (userVal1 === userVal2) {
  console.log("Value the same");
} else {
  let min = Math.min(userVal1, userVal2);
  let max = Math.max(userVal1, userVal2);

  switch (order) {
    case 1: {
      for (min; min <= max; min++) {
        console.log(min);
      }
      break;
    }

    case 2: {
      while (min <= max) {
        console.log(min);
        min++;
      }
      break;
    }

    case 3: {
      do {
        console.log(min);
        min++;
      } while (min <= max);
      break;
    }
    default:
      break;
  }
}
