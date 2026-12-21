export const FORM_ENDPOINT = "https://formspree.io/f/moewjkla";
export const EMPTY_CONTACT = Object.freeze({ name: "", email: "", message: "" });
export const CONTACT_FIELDS = Object.keys(EMPTY_CONTACT);

const emailPattern = /^[a-z0-9.!#$%&'*+\/=?^_\x60{|}~-]+@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i;
const limits = { name: 120, email: 254, message: 4000 };
const required = { name: "Enter your name.", email: "Enter your email address.", message: "Enter a message." };

export function validateContactField(key, value) {
 const trimmed = value.trim();
 if (!trimmed) return required[key];
 if (trimmed.length > limits[key]) return `Use ${limits[key]} characters or fewer.`;
 if (key === "email") {
  const local = trimmed.split("@")[0];
  if (!emailPattern.test(trimmed) || local.startsWith(".") || local.endsWith(".") || local.includes("..")) return "Enter a valid email address.";
 }
 return "";
}

export function validateContact(values) {
 return Object.fromEntries(CONTACT_FIELDS.map(key => [key, validateContactField(key, values[key])]).filter(([,error]) => error));
}

export async function sendContactMessage(values, fetchImpl = globalThis.fetch) {
 if (Object.keys(validateContact(values)).length) return { ok: false, error: "Please complete all fields before sending." };
 const data = new FormData();
 for (const key of CONTACT_FIELDS) data.set(key, values[key].trim());
 try {
  const response = await fetchImpl(FORM_ENDPOINT, {
   method: "POST",
   headers: { Accept: "application/json" },
   body: data,
  });
  if (!response.ok) {
   return { ok: false, error: response.status === 429 ? "The message limit has been reached. Please try again later or email me directly." : "Your message could not be sent. Please try again or open your email app." };
  }
  return { ok: true };
 } catch {
  return { ok: false, error: "Your message could not be sent. Please try again or open your email app." };
 }
}
