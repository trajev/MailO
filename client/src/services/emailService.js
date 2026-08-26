const BASE_URL = 'http://localhost:8080/api';

/**
 * Sends a request to the backend API to generate an email based on inputs.
 *
 * @param {Object} params
 * @param {string} params.toName - Name of the recipient
 * @param {string} params.description - Brief description of the email's purpose
 * @param {string} params.tone - Selected tone (e.g. PROFESSIONAL, SIMPLE, FRIENDLY)
 * @returns {Promise<string>} The generated email text
 */
export async function generateEmail({ toName, description, tone }) {
  const response = await fetch(`${BASE_URL}/generateMail`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      toName,
      description,
      tone,
    }),
  });

  if (!response.ok) {
    throw new Error(`Server error: ${response.status}`);
  }

  const data = await response.json();
  return data.result;
}

