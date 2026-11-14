/**
 * useEmail — EmailJS integration for ticket assignment notifications
 *
 * HOW TO SET UP (5 minutes, free):
 * 1. Go to https://www.emailjs.com and sign up with your Gmail
 * 2. Add a Gmail Email Service → copy the Service ID
 * 3. Create an Email Template with these variables:
 *      {{to_email}}      — recipient email
 *      {{to_name}}       — recipient name
 *      {{ticket_id}}     — ticket number e.g. #1042
 *      {{ticket_title}}  — ticket subject
 *      {{ticket_category}} — Computer / Software / Network / Access
 *      {{ticket_priority}} — Low / Medium / High
 *      {{ticket_desc}}   — description text
 *      {{from_name}}     — who submitted the ticket
 *      {{from_email}}    — submitter's email
 * 4. Copy the Template ID and your Public Key (Account → API Keys)
 * 5. Fill in the three values below:
 */

const EMAILJS_SERVICE_ID  = '';   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = '';   // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = '';   // e.g. 'user_XXXXXXXXXXXXXXX'

const EMAILJS_CONFIGURED =
  EMAILJS_SERVICE_ID.trim() !== '' &&
  EMAILJS_TEMPLATE_ID.trim() !== '' &&
  EMAILJS_PUBLIC_KEY.trim() !== '';

/** Lazy-load the EmailJS SDK from CDN only when needed */
function loadEmailJSSDK() {
  return new Promise((resolve, reject) => {
    if (window.emailjs) return resolve(window.emailjs);
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
    script.onload = () => {
      window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
      resolve(window.emailjs);
    };
    script.onerror = () => reject(new Error('Failed to load EmailJS SDK'));
    document.head.appendChild(script);
  });
}

/**
 * Send a ticket assignment notification email.
 * @param {object} ticket - The newly created ticket object
 * @param {object} agent  - The assigned agent user object { name, email, role, department }
 * @param {object} submitter - The user who submitted { name, email }
 * @returns {Promise<{ success: boolean, message: string }>}
 */
export async function sendTicketAssignmentEmail(ticket, agent, submitter) {
  if (!EMAILJS_CONFIGURED) {
    // Simulated — log to console and return a friendly message
    console.info(
      `%c📧 [Simulated Email] To: ${agent.email}\n` +
      `Subject: New Ticket Assigned to You — ${ticket.id}\n` +
      `Ticket: ${ticket.title} [${ticket.priority} Priority]\n` +
      `From: ${submitter.name} <${submitter.email}>`,
      'color: #2563eb; font-weight: bold;'
    );
    return { success: true, simulated: true, message: `Notification logged for ${agent.name} (${agent.email}) — configure EmailJS to send real emails.` };
  }

  try {
    const sdk = await loadEmailJSSDK();
    await sdk.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      to_email:         agent.email,
      to_name:          agent.name,
      ticket_id:        ticket.id,
      ticket_title:     ticket.title,
      ticket_category:  ticket.category,
      ticket_priority:  ticket.priority,
      ticket_desc:      ticket.description || '(no description)',
      from_name:        submitter.name,
      from_email:       submitter.email,
    });
    return { success: true, simulated: false, message: `Email sent to ${agent.name} (${agent.email})` };
  } catch (err) {
    console.error('EmailJS send failed:', err);
    return { success: false, simulated: false, message: `Failed to send email: ${err.message || err}` };
  }
}

export { EMAILJS_CONFIGURED };
