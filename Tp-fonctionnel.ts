// PARTIE 1
let counter = 0;

function add(a: number, b: number): number {
  return a + b;
}

function increment(): number {
  counter++;
  return counter;
}
console.log(add(2, 3));
console.log(increment());

console.log(add(6, 9));
console.log(increment());

console.log(add(15, 8));
console.log(increment());

// PARTIE 2
const student = { name: "Léo", grade: 14 };

function updateGrade(student: { name: string; grade: number }, newGrade: number) {
  return {
    ...student, // le spread (...) copie les proprietes de l'objet student
    grade: newGrade
  };
}
const updatedStudent = updateGrade(student, 16);

console.log("eleve avec note de base : ", student);
console.log("eleve avec nouvelle note : ", updatedStudent); 

// PARTIE 3
function applyNTimes(f: (x: number) => number, n: number, x: number): number {
  let result = x;
    for (let i = 0; i <= n; i++) {
        result = f(result);
    }
    return result;
    
}
const double = (x: number) => x * 2;
console.log("Fonction de f n fois : ", applyNTimes(double, 3, 1));


// PARTIE 4
const numbers = [1, 2, 3, 4, 5, 6];

const somme = numbers.filter(n => n % 2 === 0).map(n => n * 2).reduce((a, b) => a + b, 0);

const sum = (numbers: number[]): number => numbers.reduce((acc, x) => acc + x, 0);

const average = (numbers: number[]): number => numbers.length === 0 ? 0 : sum(numbers) / numbers.length;

const product = (numbers: number[]): number => numbers.reduce((acc, x) => acc * x, 1);

console.log("Somme nb pair : ", somme);
console.log(sum(numbers));
console.log(average(numbers)); 
console.log(product(numbers)); 

// PARTIE 5
const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 15 },
  { name: "Charlie", age: 30 },
  { name: "Diana", age: 17 },
];

const majeur = users.find(u => u.age >= 18);
const isAdult = users.some(user => user.age <= 18);
const isMinor = users.every(user => user.age >= 10);

const name1 = users.some(u => u.name === "Alice");
const name2 = users.some(u => u.name === "Eve");

const usersWithHobbies = [
  { name: "Alice", hobbies: ["climbing", "yoga"] },
  { name: "Bob", hobbies: ["gaming"] },
  { name: "Charlie", hobbies: ["reading", "hiking"] },
];

const findHobbies = usersWithHobbies.flatMap(u => u.hobbies);
const ageCroissant = users.sort((a, b) => a.age - b.age).slice(0,2);

console.log("Majeur : ", majeur);
console.log("Adulte : ", isAdult);
console.log("Mineur : ", isMinor);
console.log("Nom Alice : ", name1);
console.log("Nom Eve : ", name2);
console.log("Liste des hobby : ", findHobbies);
console.log("Age décroissant : ", ageCroissant);

// PARTIE BONUS
type User = { name: string; age: number; country: string };

const data: User[] = [
  { name: "Alice", age: 25, country: "France" },
  { name: "Bob", age: 15, country: "France" },
  { name: "Charlie", age: 30, country: "Spain" },
  { name: "Diana", age: 22, country: "France" },
];

const adulteFrancais = data.filter(user => user.country === "France" && user.age >= 18).map(user => user.name);
const ageDecroissant = data.sort((a, b) => b.age - a.age);
const moyennedAge = data.reduce((acc, user) => acc + user.age, 0) / data.length;

console.log("Liste des adultes francais : ", adulteFrancais);
console.log("Age décroissant : ", ageDecroissant);
console.log("Moyenne d'age : ", moyennedAge);