let email = "apple.pie@example.com";
function maskEmail(email) {
  const atIndex = email.indexOf('@');
  const username = email.slice(0, atIndex);
  const domain = email.slice(atIndex);
  const middle = username.slice(1, -1);
  const maskedUsername = username.replace(middle, '*'.repeat(middle.length));
  return maskedUsername + domain;
}

console.log(maskEmail(email));