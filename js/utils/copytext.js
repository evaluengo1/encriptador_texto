export function copyText(copy) {
  try {
    navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    return error;
  }
}
