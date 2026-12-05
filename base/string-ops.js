var name = "cognizant";

var reverse = name.split("").reverse().join("");
var result = reverse.charAt(0).toUpperCase() + reverse.slice(1).toLowerCase();
console.log(result);
