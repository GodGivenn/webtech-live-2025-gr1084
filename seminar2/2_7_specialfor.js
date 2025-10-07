//definim un obiect cu proprietatile name si price

const obj = {
  name: "mere",
  price: 10,
};

//iteram prin toate cheile obiectului folosind for in
for (const key in obj) {
  console.log(key);
}

const array = [1, 2, 3];
//iteram prin elementele array ului for of

for (const iterator of array) {
  //afisam fiecare elem
  console.log(iterator);
}

//tema
// implementati o functie care verifica daca un numar este prim, iar argumentul va fi transmis din linia de comanda
// implementati o functie care sa intercaleze valorile a 2 array uri intr un array
// 