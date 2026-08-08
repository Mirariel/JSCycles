function getRectangleString(width, height) {
  let result = "";

  for (let i = 1; i <= height; i++) {
    let row = "";
    for (let j = 1; j <= width; j++) {
      if (i === 1 || i === height || j === 1 || j === width) {
        row += "*";
      } else {
        row += " ";
      }
    }
    result += row + "\r\n";
  }

  return result;
}

square = getRectangleString(8, 8);

console.log(square);

function drawACross(n) {
  let result = "";

  if (n < 3) {
    result = "Not possible to draw cross for grids less than 3x3!";
  } else if (n % 2 === 0) {
    result = "Centered cross not possible!";
  } else {
    for (let i = 1; i <= n; i++) {
      let row = "";
      for (j = 1; j <= n; j++) {
        row += i === j || i + j === n + 1 ? "x" : " ";
      }
      if (i === n) {
        result += row;
      } else {
        result += row + "\n";
      }
    }
  }
  return result;
}

const cross = drawACross(7);
console.log(cross);
