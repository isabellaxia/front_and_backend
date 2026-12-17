function mutation(array) {
  const first = array[0].toLowerCase();
  const second = array[1].toLowerCase();
  for (let i = 0; i < second.length; i++) {
    if (!first.includes(second[i])) {
      return false;
    }
  }
  return true;
}