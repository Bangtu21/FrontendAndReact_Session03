let firstName: string = "bang";
let lastName: string = "tu";

let newFirstName = firstName[0]?.toUpperCase() + firstName.slice(1);
let newLastName = lastName[0]?.toUpperCase() + lastName.slice(1);

let fullName = newFirstName + "-" +newLastName;

console.log(`${fullName}`);
