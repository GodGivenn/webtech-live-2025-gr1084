//implementati o functie care returneaza numarul de caractere diferite dintre 2 stringuri de aceeasi lungime.
//primite ca parametri
//daca stringurile nu au aceeasi lungime, functia va returna -1

function diferentaCaractere(str1, str2) {
  if (str1.length != str2.length) 
    return -1;

  let count = 0;
  for (let i = 0; i < str1.length; i++) 
    if (str1[i] != str2[i]) 
        count++;

  return count;
}

console.log(diferentaCaractere("abc", "abd"));
console.log(diferentaCaractere("abc", "abcd"));
console.log(diferentaCaractere("abcd", "abxy"));
