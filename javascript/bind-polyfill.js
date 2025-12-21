let name = {
    firstName: "Sridhar",
    lastName: "Kothapalli"
}

let printName = function() {
    console.log(firstName + " " + lastName)
}

let printMyName = printName.mybind(name);
printMyName();
