function addToArray(...args) {
  //initializam un array gol
  let array = [];
  //parcurgere argumente si le adaugam in array
  for (let i = 0; i < args.length; i++) {
    array.push(args[i]);
  }
  return array;
}

console.log(addToArray(10, 20, 30, 40));
