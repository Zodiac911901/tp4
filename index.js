import message, { PI, carre } from "./mathUtils.js";

message(); // 📘 Module mathUtils chargé !
console.log("PI =", PI);
console.log("Carré de 5 =", carre(5));

// TP : Découverte de JavaScript Moderne (ES6+)
// Exercice 1 :
var x = 5;
let y = 10;
const z = 15;

x = 20; // var peut être réassignée
y = 25; // let peut aussi être réassignée
// z = 30; const ne peut pas être modifiée

console.log(x, y, z);

// les variables const ne peuvent pas etre modifiée

// Exercice 2 :
function testScope() {
  if (true) {
    var a = "var visible dans toute la fonction";
    let b = "let visible seulement ici";
  }
  console.log(a); // OK
  // console.log(b); // b n’est visible que dans le bloc if
}
testScope();

// output : var visible dans toute la fonction
// var a une portée fonctionnelle (elle peut sortire du bloc).
// let et const ont une portée limitée au bloc où elles sont crées.


// Exercice 3 :
function sayHello(name) {
  return `Bonjour ${name}`;
}

const sayHelloArrow = (name) => `Bonjour ${name}`;

console.log(sayHello("Ali")); //Bonjour Ali
console.log(sayHelloArrow("Sara")); //Bonjour Sara

// La différence est que les fonctions fléchées ne créent pas leur propre this.


// Exercice 4 :
const person = {
  name: "Sara",
  sayHello: function () {
    console.log("Bonjour " + this.name);
  },
  sayHelloArrow: () => {
    console.log("Bonjour " + this.name);
  },
};

person.sayHello();       // Bonjour Sara
person.sayHelloArrow();  // Bonjour undefined

// Dans une fonction classique, "this" fait référence à l’objet, tandis que
// dans une fonction fléchée, "this" n’est pas lié à l’objet,
// il prend le "this" du contexte global.


// Exercice 5 :
const fruits = ["pomme", "banane", "orange"];
fruits.push("kiwi"); // ajoute à la fin
fruits.pop();        // enlève le dernier élément
console.log(fruits); // ["pomme", "banane", "orange"]

// push() ajoute un élément à la fin.
// pop() retire le dernier élément du tableau.



// Exercice 6 :
const nums = [1, 2, 3, 4, 5];

// Multiplie chaque nombre par 2
console.log(nums.map(n => n * 2)); // [2, 4, 6, 8, 10]

// Garde seulement les nombres pairs
console.log(nums.filter(n => n % 2 === 0)); // [2, 4]

// Calcule la somme
console.log(nums.reduce((sum, n) => sum + n, 0)); // 15

// map() crée un nouveau tableau transformé.
// filter() garde seulement les valeurs qui remplissent une condition.
// reduce() combine toutes les valeurs pour faire la somme.


// Exercice 7 :
const nums1 = [1, 2, 3, 4, 5];
console.log(nums1.find(n => n > 3));  // 4
console.log(nums1.some(n => n < 0));  // false
console.log(nums1.every(n => n > 0)); // true

// find() renvoie le premier élément qui correspond.
// some() vérifie si au moins un élément respecte la condition.
// every() vérifie si tous les éléments la respectent.


// Exercice 8 :
const user = { id: 1, name: "Ali", city: "Rabat" };

// Déstructuration
const { name, city } = user;
console.log(`${name} habite à ${city}`); // Ali habite à Rabat

// Renommage et reste
const { name: fullName, ...rest } = user;
console.log(fullName); // Ali
console.log(rest); // { id: 1, city: 'Rabat' }

// La déstructuration permet d’extraire directement les valeurs d’un objet.
// (rest) permet de garder les autres propriétés.


// Exercice 9 :
const p = new Promise((resolve) => {
  setTimeout(() => resolve("Opération terminée !"), 2000);
});

p.then(result => console.log(result)); // Opération terminée !

// Promise() représente un résultat future.
// setTimeout permet d’exécuter du code après un certain délai.
// then() s’exécute quand Promise() est exécutée.


// Exercice 10 :
async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log(data);
  } catch (e) {
    console.error("Erreur :", e.message);
  }
}

getUsers();

// async / await rend le code asynchrone plus lisible.
// await attend la réponse avant de continuer.
// try/catch permet de gérer les erreurs réseau.
// Aprés execution du code on a eu le résultat suivant
/*[
  {
    id: 1,
    name: 'Leanne Graham',     
    username: 'Bret',
    email: 'Sincere@april.biz',
    address: {
      street: 'Kulas Light',   
      suite: 'Apt. 556',       
      city: 'Gwenborough',     
      zipcode: '92998-3874',
      geo: [Object]
    },
    phone: '1-770-736-8031 x56442',
    website: 'hildegard.org',
    company: {
      name: 'Romaguera-Crona',
      catchPhrase: 'Multi-layered client-server neural-net',
      bs: 'harness real-time e-markets'
    }
  },
  {
    id: 2,
    name: 'Ervin Howell',
    username: 'Antonette',
    email: 'Shanna@melissa.tv',
    address: {
      street: 'Victor Plains',
      suite: 'Suite 879',
      city: 'Wisokyburgh',
      zipcode: '90566-7771',
      geo: [Object]
    },
    phone: '010-692-6593 x09125',
    website: 'anastasia.net',
    company: {
      name: 'Deckow-Crist',
      catchPhrase: 'Proactive didactic contingency',
      bs: 'synergize scalable supply-chains'
    }
  },
  {
    id: 3,
    name: 'Clementine Bauch',
    username: 'Samantha',
    email: 'Nathan@yesenia.net',
    address: {
      street: 'Douglas Extension',
      suite: 'Suite 847',
      city: 'McKenziehaven',
      zipcode: '59590-4157',
      geo: [Object]
    },
    phone: '1-463-123-4447',
    website: 'ramiro.info',
    company: {
      name: 'Romaguera-Jacobson',
      catchPhrase: 'Face to face bifurcated interface',
      bs: 'e-enable strategic applications'
    }
  },
  {
    id: 4,
    name: 'Patricia Lebsack',
    username: 'Karianne',
    email: 'Julianne.OConner@kory.org',
    address: {
      street: 'Hoeger Mall',
      suite: 'Apt. 692',
      city: 'South Elvis',
      zipcode: '53919-4257',
      geo: [Object]
    },
    phone: '493-170-9623 x156',
    website: 'kale.biz',
    company: {
      name: 'Robel-Corkery',
      catchPhrase: 'Multi-tiered zero tolerance productivity',
      bs: 'transition cutting-edge web services'
    }
  },
  {
    id: 5,
    name: 'Chelsey Dietrich',
    username: 'Kamren',
    email: 'Lucio_Hettinger@annie.ca',
    address: {
      street: 'Skiles Walks',
      suite: 'Suite 351',
      city: 'Roscoeview',
      zipcode: '33263',
      geo: [Object]
    },
    phone: '(254)954-1289',
    website: 'demarco.info',
    company: {
      name: 'Keebler LLC',
      catchPhrase: 'User-centric fault-tolerant solution',
      bs: 'revolutionize end-to-end systems'
    }
  },
  {
    id: 6,
    name: 'Mrs. Dennis Schulist',
    username: 'Leopoldo_Corkery',
    email: 'Karley_Dach@jasper.info',
    address: {
      street: 'Norberto Crossing',
      suite: 'Apt. 950',
      city: 'South Christy',
      zipcode: '23505-1337',
      geo: [Object]
    },
    phone: '1-477-935-8478 x6430',
    website: 'ola.org',
    company: {
      name: 'Considine-Lockman',
      catchPhrase: 'Synchronised bottom-line interface',
      bs: 'e-enable innovative applications'
    }
  },
  {
    id: 7,
    name: 'Kurtis Weissnat',
    username: 'Elwyn.Skiles',
    email: 'Telly.Hoeger@billy.biz',
    address: {
      street: 'Rex Trail',
      suite: 'Suite 280',
      city: 'Howemouth',
      zipcode: '58804-1099',
      geo: [Object]
    },
    phone: '210.067.6132',
    website: 'elvis.io',
    company: {
      name: 'Johns Group',
      catchPhrase: 'Configurable multimedia task-force',
      bs: 'generate enterprise e-tailers'
    }
  },
  {
    id: 8,
    name: 'Nicholas Runolfsdottir V',
    username: 'Maxime_Nienow',
    email: 'Sherwood@rosamond.me',
    address: {
      street: 'Ellsworth Summit',
      suite: 'Suite 729',
      city: 'Aliyaview',
      zipcode: '45169',
      geo: [Object]
    },
    phone: '586.493.6943 x140',
    website: 'jacynthe.com',
    company: {
      name: 'Abernathy Group',
      catchPhrase: 'Implemented secondary concept',
      bs: 'e-enable extensible e-tailers'
    }
  },
  {
    id: 9,
    name: 'Glenna Reichert',
    username: 'Delphine',
    email: 'Chaim_McDermott@dana.io',
    address: {
      street: 'Dayna Park',
      suite: 'Suite 449',
      city: 'Bartholomebury',
      zipcode: '76495-3109',
      geo: [Object]
    },
    phone: '(775)976-6794 x41206',
    website: 'conrad.com',
    company: {
      name: 'Yost and Sons',
      catchPhrase: 'Switchable contextually-based project',
      bs: 'aggregate real-time technologies'
    }
  },
  {
    id: 10,
    name: 'Clementina DuBuque',
    username: 'Moriah.Stanton',
    email: 'Rey.Padberg@karina.biz',
    address: {
      street: 'Kattie Turnpike',
      suite: 'Suite 198',
      city: 'Lebsackbury',
      zipcode: '31428-2261',
      geo: [Object]
    },
    phone: '024-648-3804',
    website: 'ambrose.net',
    company: {
      name: 'Hoeger LLC',
      catchPhrase: 'Centralized empowering task-force',
      bs: 'target end-to-end models'
    }
  }
]*/

// Exercice 11 :
const nom = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${nom}, il est ${hour}h`); // Bonjour Nadia, il est 22h

// Les backticks (`) permettent d’insérer facilement des variables avec ${}.


// Exercice 12 :
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log(arr2); // [1, 2, 3, 4]

function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4)); // 10

// .reduce() fait la somme de tous les éléments.
// ((a, b) => a + b, 0) additionne deux par deux les valeurs du tableau en initialisant la valeur en 0


// Exercice 13 :
const settings = { theme: null };
console.log(settings.theme ?? "light"); // "light"

const user2 = { profile: { email: "x@y.com" } };
console.log(user2.profile?.email); // "x@y.com"
console.log(user2.address?.city);  // undefined

// ?. permet d’accéder à une propriété sans planter si elle n’existe pas.
// ?? donne une valeur par défaut uniquement si on a null ou undefined à gauche.


// Exercice : Gestion des produits
const produits = [
  { nom: "Thon", prix: 15, expireLe: "2029-12-01" },
  { nom: "Pattes", prix: 14, expireLe: "2027-01-01" },
  { nom: "Lait", prix: 10, expireLe: "2026-02-15" },
];

const aujourdHui = new Date();

// Filtrer les produits non expirés
const valides = produits.filter(p => new Date(p.expireLe) > aujourdHui);

// Calculer le total
const total = valides.reduce((s, p) => s + p.prix, 0);

console.log("Produits valides :", valides);
console.log("Total :", total, "DH");

// On garde seulement les produits dont la date d’expiration est dans le futur.
// Ensuite, on additionne leurs prix avec reduce().
// output :
/*
Produits valides : [
  { nom: 'Thon', prix: 15, expireLe: '2029-12-01' },
  { nom: 'Pattes', prix: 14, expireLe: '2027-01-01' },
  { nom: 'Lait', prix: 10, expireLe: '2026-02-15' }
]
Total : 39 DH
*/