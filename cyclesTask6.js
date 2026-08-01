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