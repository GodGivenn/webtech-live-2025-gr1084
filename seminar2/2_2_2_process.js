let hello = (nume) => {
  return `Salutare ${nume}`;
};

// console.log(hello(process.argv[2]));

//o functie care calc suma a doua nr
let suma = (a, b) => {
  return a + b;
};

function suma2(a, b) {
  return a + b;
}

// console.log(suma(2, 5));

//definiti o functie care ridica la patrat si afiseaza valoarea ridicata, valoare transmisa din linie de comanda
function patrat(x) {
  return x * x;
}

// console.log(patrat(process.argv[2]));

const pow2 = (nr) => {
  return nr * nr;
};

if (process.length < 3) {
  console.log("parametrii insuficienti");
} else {
  console.log(pow2(parseInt(process.argv[2])));
}


