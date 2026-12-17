function sanitizeLog(entry, disallowedCharacters) {
  let result = '';
  for (let i = 0; i < entry.length; i++) {
    if (disallowedCharacters.includes(entry[i])) {
      result += "#";
    } else {
      result += entry[i];
    }
  }
  return result;
}

function cleanLogs(logs, disallowedCharacters) {
  let sanitizedCount = 0;
  let informationalCount = 0;
  for (let i = 0; i < logs.length; i++) {
    const entry = logs[i];
    if (entry.includes("$")) {
      return "Sanitizing stopped. Failure Reason: Fatal character occurred.";
    }
    if (entry.startsWith("/")) {
      informationalCount++;
    } else {
      sanitizeLog(entry, disallowedCharacters);
      sanitizedCount++;
    }
  }
  return `Total Entry Count: ${logs.length}. Sanitized Entry Count: ${sanitizedCount}. Informational Entry Count: ${informationalCount}. Finished sanitizing logs.`;
}