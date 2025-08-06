var _a, _b;
var firstName = "bang";
var lastName = "tu";
var newFirstName = ((_a = firstName[0]) === null || _a === void 0 ? void 0 : _a.toUpperCase()) + firstName.slice(1);
var newLastName = ((_b = lastName[0]) === null || _b === void 0 ? void 0 : _b.toUpperCase()) + lastName.slice(1);
var fullName = newFirstName + "-" + newLastName;
console.log("".concat(fullName));
