interface User {
  name: string;
  age: number;
}

// create obj
let userObj: Pick<User, "name"> = {
  name: "Injy",
};

console.log("Q1:", userObj);


interface Profile {
  username?: string;
  email?: string;
}

// create object with all properties using Required
let profileObj: Required<Profile> = {
  username: "injy123",
  email: "engyelbarwy22@gmail.com",
};

console.log("Q2:", profileObj);



type ColorKeys = "red" | "green" | "blue";

const colorMap: Record<ColorKeys, string> = {
  red: "#ff0000",
  green: "#00ff00",
  blue: "#0000ff",
};


console.log("Q3:", colorMap.red);



interface Person {
  name: string;
  age: number;
  email: string;
}

type BasicPerson = Pick<Person, "name" | "email">;

let p1: BasicPerson = {
  name: "Nour",
  email: "nour@gmail.com",
};

console.log("Q4:", p1);



type PersonWithoutAge = Omit<Person, "age">;

let p2: PersonWithoutAge = {
  name: "Salma",
  email: "salma@gmail.com",
};

console.log("Q5:", p2);


// Exclude "yellow"

type Colors = "red" | "green" | "blue" | "yellow";

type MainColors = Exclude<Colors, "yellow">;

let c1: MainColors = "red";
let c2: MainColors = "green";

console.log("Q6:", c1, c2);



//  Extract red & blue

type SelectedColors = Extract<Colors, "red" | "blue">;

let c3: SelectedColors = "blue";
let c4: SelectedColors = "red";

console.log("Q7:", c3, c4);


// Q8: Remove null & undefined

type MaybeString = string | null | undefined;

type PureString = Extract<MaybeString, string>;

let t1: PureString = "Injy";

console.log("Q8:", t1);
export {};