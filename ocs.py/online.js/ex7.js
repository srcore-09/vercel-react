function uniqueValues(arr) {
	var result = [];
	for (var i = 0; i < arr.length; i++) {
		var val = arr[i];
		var found = false;
		for (var j = 0; j < result.length; j++) {
			if (result[j] === val) {
				found = true;
				break;
			}
		}
		if (!found) {
			result.push(val);
		}
	}
	return result;
}

console.log(uniqueValues([1, 2, 2, 3, 1]));
console.log(uniqueValues(["a", "a", "b"]));

console.log('Exercise 07 zakonchen');

