function chunkArrayInGroups(array, number) {
  const result = [];
  for (let i = 0; i < array.length; i += number) {
    result.push(array.slice(i, i + number));
  }
  return result;
}