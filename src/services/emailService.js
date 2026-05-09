import emailjs from '@emailjs/browser';

// ─────────────────────────────────────────────────────────────
// ✏️  FILL THESE IN from your EmailJS dashboard (emailjs.com)
//     1. Create a free account
//     2. Add an Email Service (Gmail) → copy Service ID
//     3. Create a Template (see instructions below) → copy Template ID
//     4. Go to Account → API Keys → copy your Public Key
// ─────────────────────────────────────────────────────────────
const SERVICE_ID  = 'service_1x3zxir';
const TEMPLATE_ID = 'template_f2ivinb';
const PUBLIC_KEY  = 'ndpvk644oZ59HKk1S';

// ─────────────────────────────────────────────────────────────
// EmailJS Template variables you need in your template:
//   {{version}}   — date/time of submission
//   {{answers}}   — all 10 Q&A pairs
// ─────────────────────────────────────────────────────────────

/**
 * Sends Shanzay's quiz answers to Muhammad Ashar's email.
 * @param {Array<{question: string, answer: string}>} answers
 */
export async function sendAnswers(answers) {
  const version = new Date().toLocaleString('en-PK', {
    timeZone: 'Asia/Karachi',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  const answersText = answers
    .map((a, i) => `Q${i + 1}: ${a.question}\nA: ${a.answer}`)
    .join('\n\n');

  const templateParams = {
    version,
    answers: answersText,
  };

  return emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
}
