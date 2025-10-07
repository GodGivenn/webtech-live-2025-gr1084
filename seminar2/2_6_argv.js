//initializam un array
const array = [1, 2, 3, 7];

//functia primeste 3 parametrii si returneaza suma acestora.
function sum(a, b, c) {
  return a + b + c;
}

console.log(sum(...array)); /// ... = spread opperator
