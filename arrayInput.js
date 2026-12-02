const prompt = require("prompt-sync")();
let number = [0];
for (let index = 0; index >= 0; index++){
	let Userinput = prompt("Enter number for index('done' to end): ");
		if (Userinput.toLowerCase() == "done" ){
		break;
	}
	Userinput = Number(Userinput);
	number[index] = Userinput 

}
for (let count = 0; count < number.length; count++){
	number[count] *= 2
}
console.log (number)