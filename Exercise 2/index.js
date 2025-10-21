//1. Array Exercises

let people = ["Greg", "Mary", "Devon", "James"];

// 1. For-loop
for (let i = 0; i < people.length; i++) {
  console.log(people[i]);
}

// 2. forEach()
people.forEach(function (person) {
  console.log(person);
});

// 3. Remove "Greg"
people.shift();

// 4. Remove "James"
people.pop();

// 5. Add "Matt"
people.unshift("Matt");

// 6. Add your name
people.push("Gabriel");

// 7. Exit loop after "Mary"
for (let i = 0; i < people.length; i++) {
  console.log(people[i]);
  if (people[i] === "Mary") {
    break;
  }
}

// 8. Copy without "Mary" or "Matt"
let newPeople = people.slice(2);
console.log("New People:", newPeople);

// 9. Redefine and splice
people = ["Greg", "Mary", "Devon", "James"];
people.shift();
people.unshift("Matt");
people.splice(2, 1, "Elizabeth", "Artie", "Gabriel");
console.log("After splice:", people);

// 10. Concatenate "Bob"
let withBob = people.concat("Bob");
console.log("Final Result:", withBob);

// 2.Object Exercises

let programming = {
  languages: ["JavaScript", "Python", "Ruby"],
  isChallenging: true,
  isRewarding: true,
  difficulty: 8,
  jokes:
    "http://stackoverflow.com/questions/234075/what-is-your-best-programmer-joke",
};

// 1. Add "Go"
programming.languages.push("Go");

// 2. Change difficulty (bracket notation)
programming["difficulty"] = 7;

// 3. Remove jokes
delete programming.jokes;

// 4. Add isFun
programming.isFun = true;

// 5. Map() languages
let updatedLanguages = programming.languages.map((lang, index) => {
  return index + " - " + lang;
});
console.log("Updated Languages:", updatedLanguages);

console.log("Final Programming Object:", programming);
