const randValue = Math.floor(Math.random() * 20) + 1;
let userValue = Number(prompt("Введіть ваше значення"));

while (userValue !== randValue) {
  let help = false;

  for (let i = userValue - 3; i <= userValue + 3; i++) {
    if (i === randValue) {
      help = true;
    }
  }

  console.log(help ? "Гаряче" : "Холодно");

  userValue = Number(prompt("Введіть інше значення"));
  if (userValue === randValue) {
    alert("Вітаю, ви вгадали значення");
  }

  if (userValue === 0) {
    alert("Гру скасовано");
    break;
  }
}
