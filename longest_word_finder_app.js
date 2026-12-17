function findLongestWordLength(string) {
  let currentLength = 0;
  let maxLength = 0;
  for (let i = 0; i < string.length; i++) {
    if (string[i] === " ") {
      if (currentLength > maxLength) {
        maxLength = currentLength;
      }
      currentLength = 0;
    } else {
      currentLength++;
    }
  }
  if (currentLength > maxLength) {
    maxLength = currentLength;
  }
  return maxLength;
}