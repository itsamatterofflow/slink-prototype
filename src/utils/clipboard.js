// Copies https://<text> and reports the result through notify(message).
export async function copyLink(text, notify) {
  try {
    await navigator.clipboard.writeText(`https://${text}`);
    notify(`Copied ${text}`);
  } catch {
    notify(`Couldn’t copy — select ${text} and copy it`);
  }
}
