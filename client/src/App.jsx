import { useState } from 'react';
import './App.css';

function App() {
  const [toName, setToName] = useState('');
  const [description, setDescription] = useState('');
  const [tone, setTone] = useState('PROFESSIONAL');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false); // State for copy feedback

  // Generate Email
  const handleGenerate = async () => {
    if (!toName.trim()) {
      alert('Please enter the recipient name.');
      return;
    }

    if (!description.trim()) {
      alert('Please enter a description for the email.');
      return;
    }

    setIsLoading(true);
    setResponse('');
    setIsCopied(false); // Reset copy status on new generation

    try {
      const res = await fetch(
        'http://localhost:8080/api/generateMail',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            toName,
            description,
            tone,
          }),
        }
      );

      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }

      const data = await res.json();

      setResponse(data.result);
    } catch (error) {
      console.error(error);
      setResponse('Error connecting to the AI server.');
    } finally {
      setIsLoading(false);
    }
  };

  // Separate Subject and Email Body
  const getEmailParts = () => {
    if (!response) {
      return {
        subject: '',
        body: '',
      };
    }

    const lines = response.split('\n');

    const subjectIndex = lines.findIndex((line) =>
      line.trim().toLowerCase().startsWith('subject:')
    );

    if (subjectIndex === -1) {
      return {
        subject: '',
        body: response,
      };
    }

    const subject = lines[subjectIndex]
      .replace(/^subject:\s*/i, '')
      .trim();

    const body = lines
      .slice(subjectIndex + 1)
      .join('\n')
      .trim();

    return {
      subject,
      body,
    };
  };

  // Copy Email to Clipboard
  const handleCopy = async () => {
    const { subject, body } = getEmailParts();
    const fullText = `Subject: ${subject}\n\n${body}`;

    try {
      await navigator.clipboard.writeText(fullText);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000); // Reset text after 2 seconds
    } catch (error) {
      console.error('Failed to copy text: ', error);
      alert('Failed to copy email to clipboard.');
    }
  };

  // Send Email through Gmail
  const handleSendEmail = () => {
    if (!toName.trim()) {
      alert('Please enter the recipient name.');
      return;
    }

    if (!response) {
      alert('Please generate an email first.');
      return;
    }

    const emailId = prompt('Enter recipient email address:');

    if (!emailId || !emailId.trim()) {
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailId.trim())) {
      alert('Please enter a valid email address.');
      return;
    }

    const { subject, body } = getEmailParts();

    const gmailUrl =
      'https://mail.google.com/mail/?view=cm&fs=1' +
      `&to=${encodeURIComponent(emailId.trim())}` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.open(gmailUrl, '_blank');
  };

  const { subject, body } = getEmailParts();

  return (
    <div className="container">
      <h1>AI Email Generator</h1>

      {/* Input Section */}
      <div className="input-section">
        {/* To */}
        <div className="input-row">
          <label>To:</label>
          <input
            type="text"
            value={toName}
            onChange={(e) => setToName(e.target.value)}
            placeholder="e.g. John"
          />
        </div>

        {/* Description */}
        <div className="input-row">
          <label>What is the email about?</label>
          <textarea
            rows="5"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. requesting leave for 2 days from tomorrow for attending my cousin's marriage"
          />
        </div>
      </div>

      {/* Tone Section */}
      <div className="action-section">
        <label>Select Tone:</label>
        <div className="button-group">
          <button
            type="button"
            className={tone === 'PROFESSIONAL' ? 'active' : ''}
            onClick={() => setTone('PROFESSIONAL')}
          >
            Professional
          </button>
          <button
            type="button"
            className={tone === 'SIMPLE' ? 'active' : ''}
            onClick={() => setTone('SIMPLE')}
          >
            Simple & Direct
          </button>
          <button
            type="button"
            className={tone === 'FRIENDLY' ? 'active' : ''}
            onClick={() => setTone('FRIENDLY')}
          >
            Friendly
          </button>
        </div>
      </div>

      {/* Generate Button */}
      <button
        type="button"
        className="generate-btn"
        onClick={handleGenerate}
        disabled={isLoading}
      >
        {isLoading ? 'Drafting Email...' : 'Generate Email'}
      </button>

      {/* Generated Email */}
      {response && (
        <div className="response-section">
          <label>Generated Email:</label>

          <div className="email-result">
            {/* Email Header */}
            <div className="email-header">
              <div className="email-field">
                <span className="email-label">To:</span>
                <span>{toName}</span>
              </div>

              <div className="email-field">
                <span className="email-label">Subject:</span>
                <span>{subject || 'No subject generated'}</span>
              </div>
            </div>

            <hr />

            {/* Email Body */}
            <div className="email-body">{body}</div>
          </div>

          {/* Action Buttons (Copy & Send) */}
          <div className="response-buttons" style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button
              type="button"
              className="copy-email-btn"
              onClick={handleCopy}
            >
              {isCopied ? 'Copied! ✓' : 'Copy to Clipboard'}
            </button>

            <button
              type="button"
              className="send-email-btn"
              onClick={handleSendEmail}
            >
              Send Email
            </button>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!response && !isLoading && (
        <div className="response-placeholder">
          Your generated email will appear here...
        </div>
      )}
    </div>
  );
}

export default App;