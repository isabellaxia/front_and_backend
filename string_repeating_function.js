function repeatStringNumTimes(string, number) {
  let string1 = '';
  if (number > 0) {
    for (let i = 0; i < number; i++) {
      string1 += string;
    }
  } else {
    return "";
  }
  return string1;
}

console.log(repeatStringNumTimes("*", 3));