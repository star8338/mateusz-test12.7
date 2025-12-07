function isBalanced(str) {
	let length = str.length;
	var input = str;
	for (let i = 0; i < length; i++) {
		if (
			(input[i] === ")" && input[i - 1] === "(") ||
			(input[i] === "]" && input[i - 1] === "[") ||
			(input[i] === "}" && input[i - 1] === "{")
		) {
			input = input.replace(input[i], "");
			input = input.replace(input[i - 1], "");
			i = 0;
		}
	}
	if (input == "") return "true";
	return "false";
}

var input = "(((())))";
console.log(isBalanced(input));
