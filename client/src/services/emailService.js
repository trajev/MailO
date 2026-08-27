import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api';

// Create a configured Axios instance
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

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
  try {
    const response = await api.post('/generateMail', {
      toName,
      description,
      tone,
    });
    return response.data.result;
  } catch (error) {
    let errorMessage = error.message || 'Server error occurred';
    if (error.response?.data) {
      const data = error.response.data;
      if (data.errors && data.errors.length > 0) {
        errorMessage = data.errors.map((err) => err.defaultMessage).join(', ');
      } else if (data.message) {
        errorMessage = data.message;
      }
    }
    throw new Error(errorMessage);
  }
}

