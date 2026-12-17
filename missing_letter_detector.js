function fearNotLetter(string) {
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  const startIndex = alphabet.indexOf(string[0]);
  for (let i = startIndex; i < alphabet.length; i++) {
    if (!string.includes(alphabet[i])) {
      return alphabet[i];
    }
  }
  return undefined;
}