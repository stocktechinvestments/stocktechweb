import axios from "axios";

const FALLBACK_MESSAGE =
  "Sorry, your message could not be sent. Please call or WhatsApp us on +91 96517 27272.";

/**
 * Text to show when a form cannot be sent. Always returns a string: rendering
 * the raw error object in a toast crashes the whole page.
 */
export function getFormErrorMessage(error: unknown): string {
  // 4xx: the visitor can correct the entry, so show what the server said.
  if (axios.isAxiosError(error) && error.response && error.response.status < 500) {
    const message = error.response.data?.message;
    if (typeof message === "string" && message) return message;
  }
  return FALLBACK_MESSAGE;
}
