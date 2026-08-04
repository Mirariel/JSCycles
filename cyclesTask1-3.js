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

const userVal1 = Number(prompt("VALUE 1:"));
const userVal2 = Number(prompt("VALUE 2:"));

const order = Number(
  prompt(
    "Оберіть тип циклу \n 1 - Цикл for\n 2 - Цикл while \n 3 - Цикл do while",
  ),
);

if (userVal1 === userVal2) {
  console.log("Value the same");
} else {
  let min = Math.min(userVal1, userVal2);
  const max = Math.max(userVal1, userVal2);
  let sum = 0;

  switch (order) {
    case 1: {
      for (min; min <= max; min++) {
        sum += min;
      }
      console.log("sum :>> ", sum);
      break;
    }

    case 2: {
      while (min <= max) {
        sum += min;
        min++;
      }
      console.log("sum :>> ", sum);
      break;
    }

    case 3: {
      do {
        sum+=min;
        min++;
      } while (min <= max);
      console.log("sum :>> ", sum);
      break;
    }
    default:
      break;
  }
}
