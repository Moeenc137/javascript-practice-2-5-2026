const restaurant = {
  name: "Classico Italiano",
  location: "Via Angelo Tavanti 23, Firenze, Italy",
  categories: ["Italian", "Pizzeria", "Vegetarian", "Organic"],
  starterMenu: ["Focaccia", "Bruschetta", "Garlic Bread", "Caprese Salad"],
  mainMenu: ["Pizza", "Pasta", "Risotto"],

  openingHours: {
    thu: {
      open: 12,
      close: 22,
    },
    fri: {
      open: 11,
      close: 23,
    },
    sat: {
      open: 0, // Open 24 hours
      close: 24,
    },
  },
};

//looping over an array using forloop:
for (const item of restaurant.starterMenu) {
  console.log(item);
}

//using entries function to also get the index value of menu:
for (const item of restaurant.starterMenu.entries()) {
  console.log(item);
}

//using destructuring in loop to also display the index.
for (const [i, el] of restaurant.starterMenu.entries()) {
  console.log(`${i + 1}: ${el}`);
}

//object literls:
//object inside an object can be dianamically rendered from outside of the object:
let objAdd = {
  num1: 1,
  num2: 2,
  num3: 3,
  str: "string",
};
//can directly define the funciton without writng "function"
//names can be dinamically changed through an array or anything.
let weakdays = ["mon", "tue", "wed", "thu"];
let obj = {
  objAdd,
  objFun(para1, para2) {},
  [weakdays[0]]: "Monday",
  [weakdays[1]]: "Tuesday",
  [`day-${2 + 4}`]: "Wednesday",
};
console.log(obj);

//Looping over objects
//Objects are not directly iterable in js , but we can turn an object into array to loop over it
//using object.keys property.
for (const day of Object.keys(restaurant.openingHours)) {
  console.log(day);
}
let properties = Object.keys(restaurant.openingHours);
console.log(properties); //it prints an array because this object.keys property actually turns an
//object into array.
let openStr = `We are open on ${properties.length} days : `;
for (const day of properties) {
  console.log((openStr += `${day},`));
}

//by using the object keys we can only get the main values, but if there are objects nested inside
//the object on which the object.keys is used, to get the values of the objects inside objects we
//can use object. values

let propertyVal = Object.values(restaurant.openingHours);
console.log(propertyVal);

//To get entire object:
let propertyObj = Object.entries(restaurant.openingHours);
console.log(propertyObj);

//using destructuring in for loop:
for (const [key, { open, close }] of propertyObj) {
  if (open === 0 || close === 0) {
    console.log(`open 24 hours on ${key}`);
  } else {
    console.log(`We are open on ${key} at ${open} and close at ${close}`);
  }
}
