import { useState } from 'react';
import toast from 'react-hot-toast';
import { generateEmail } from '../services/emailService';
import EmailForm from '../components/EmailForm';
import EmailResult from '../components/EmailResult';
import LoadingState from '../components/LoadingState';
import ErrorMessage from '../components/ErrorMessage';
import { LuSparkles, LuMail, LuLightbulb, LuZap } from 'react-icons/lu';

export default function EmailGenerator() {
  const [toName, setToName] = useState('');
  const [description, setDescription] = useState('');
  const [tone, setTone] = useState('PROFESSIONAL');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [error, setError] = useState('');

  // Generate Email
  const handleGenerate = async () => {
    if (!toName.trim()) {
      const msg = 'Please enter the recipient name.';
      setError(msg);
      toast.error(msg);
      return;
    }

    if (!description.trim()) {
      const msg = 'Please enter a description for the email.';
      setError(msg);
      toast.error(msg);
      return;
    }

    if (description.trim().length < 10 || description.trim().length > 2000) {
      const msg = 'Description must be between 10 and 2000 characters.';
      setError(msg);
      toast.error(msg);
      return;
    }

    setIsLoading(true);
    setResponse('');
    setIsCopied(false);
    setError('');

    try {
      const emailResult = await generateEmail({
        toName: toName.trim(),
        description: description.trim(),
        tone
      });
      setResponse(emailResult);
      toast.success('Email draft generated successfully!');
    } catch (err) {
      console.error(err);
      const errMsg = err.message || 'Error connecting to the AI server.';
      setError(errMsg);
      toast.error(errMsg);
    } finally {
      setIsLoading(false);
    }
  };

  // Helper to parse subject and body
  const getEmailParts = () => {
    if (!response) {
      return { subject: '', body: '' };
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

    return { subject, body };
  };

  // Copy Email to Clipboard
  const handleCopy = async () => {
    const { subject, body } = getEmailParts();
    const fullText = `Subject: ${subject}\n\n${body}`;

    try {
      await navigator.clipboard.writeText(fullText);
      setIsCopied(true);
      toast.success('Copied to clipboard!');
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
      setError('Failed to copy email to clipboard.');
      toast.error('Failed to copy to clipboard.');
    }
  };

  // Send Email through Gmail
  const handleSendEmail = () => {
    if (!toName.trim()) {
      const msg = 'Please enter the recipient name.';
      setError(msg);
      toast.error(msg);
      return;
    }

    if (!response) {
      const msg = 'Please generate an email first.';
      setError(msg);
      toast.error(msg);
      return;
    }

    const emailId = prompt('Enter recipient email address:');

    if (emailId === null) {
      return;
    }

    if (!emailId.trim()) {
      const msg = 'Email address is required.';
      setError(msg);
      toast.error(msg);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailId.trim())) {
      const msg = 'Please enter a valid email address.';
      setError(msg);
      toast.error(msg);
      return;
    }

    const { subject, body } = getEmailParts();

    const gmailUrl =
      'https://mail.google.com/mail/?view=cm&fs=1' +
      `&to=${encodeURIComponent(emailId.trim())}` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    toast.success('Opening Gmail draft...');
    window.open(gmailUrl, '_blank');
  };

  // Clear states
  const handleClear = () => {
    setToName('');
    setDescription('');
    setTone('PROFESSIONAL');
    setResponse('');
    setError('');
    setIsCopied(false);
    toast.success('Composer cleared');
  };

  return (
    <div className="space-y-10 max-w-10xl mx-auto">
      {/* Header Banner */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wide">
          <LuSparkles className="w-3.5 h-3.5" />
          <span>AI Email Composer</span>
        </div>
        <h1 className="text-3xl font-extrabold sm:text-4xl md:text-5xl text-base-content tracking-tight">
          Craft perfect emails effortlessly
        </h1>
        <p className="text-base sm:text-lg text-base-content/65 max-w-xl mx-auto">
          Specify your recipient, key details, and desired tone—our AI generates polished, context-aware email drafts in seconds.
        </p>
      </div>

      {/* Error Alert */}
      {error && <ErrorMessage message={error} onDismiss={() => setError('')} />}

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Form Column (7 cols on desktop) */}
        <div className="lg:col-span-5 space-y-6">
          <EmailForm
            toName={toName}
            setToName={setToName}
            description={description}
            setDescription={setDescription}
            tone={tone}
            setTone={setTone}
            onSubmit={handleGenerate}
            isLoading={isLoading}
          />
        </div>

        {/* Output & Status Column (5 cols on desktop) */}
        <div className="lg:col-span-7 space-y-6 flex flex-col">
          {isLoading && <LoadingState />}

          {!isLoading && response && (
            <EmailResult
              toName={toName}
              response={response}
              isCopied={isCopied}
              onCopy={handleCopy}
              onSend={handleSendEmail}
              onRegenerate={handleGenerate}
              onClear={handleClear}
            />
          )}

          {!isLoading && !response && (
            <div className="card bg-base-100 border border-base-200 border-dashed p-8 rounded-2xl flex flex-col items-center justify-center text-center min-h-[380px] space-y-4">
              <div className="bg-base-200/80 p-4 rounded-2xl text-base-content/40">
                <LuMail className="h-8 w-8 text-primary/70" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-lg text-base-content">No draft generated yet</h3>
                <p className="text-sm text-base-content/60 max-w-xs mx-auto">
                  Fill in the recipient and message details on the left, select a tone, and click Generate.
                </p>
              </div>
              <div className="pt-2 flex items-center justify-center gap-4 text-xs text-base-content/50">
                <span className="flex items-center gap-1">
                  <LuZap className="w-3.5 h-3.5 text-primary" /> Instant AI
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <LuLightbulb className="w-3.5 h-3.5 text-secondary" /> 3 Tone Styles
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}