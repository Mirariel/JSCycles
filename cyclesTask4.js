const randValue = Math.floor(Math.random() * 20) + 1;
let userValue = prompt("Введіть ваше значення");

while (userValue !== randValue) {
  let help = false;

  if (userValue === null) {
    alert("Гру скасовано");
    break;
  }

  userValue = Number(userValue);

  if (userValue === "NaN" || userValue <= 0 || userValue > 20) {
    userValue = prompt("Введіть значення числом від 1 до 20");
    continue;
  } else {
    if (Math.abs(userValue - randValue) <= 3) {
      help = true;
    }

    console.log(help ? "Гаряче" : "Холодно");

    if (userValue === randValue) {
      alert("Вітаю, ви вгадали значення");
      break;
    }
    userValue = prompt("Введіть інше значення");
  }
}
