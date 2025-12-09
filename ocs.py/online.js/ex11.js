function wordLengths(words) {
  var result = [];
  for (var i = 0; i < words.length; i++) {
    result.push(words[i].length);
  }
  return result;
}

console.log(wordLengths(["apple", "hi", "JS"]));
console.log(wordLengths([]));

console.log('Exercise 11 zakoncheng');
