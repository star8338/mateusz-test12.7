function chunk(array, size) {
	let length = array.length;
	let arr = [];
	for (let i = 0; i < length; i += size) {
		arr = [];
		for (let j = i; j < i + size; j++)
			if (array[j] != undefined) arr.push(array[j]);
		console.log(arr);
	}
}

var array = ["a", "b", "c", "d"];
var length = 3;
chunk(array, length);
