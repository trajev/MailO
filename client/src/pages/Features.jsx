import { Sparkles, CheckCircle2, Terminal } from 'lucide-react';

export default function Features() {
  return (
    <div className="space-y-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-extrabold sm:text-4xl md:text-5xl text-base-content tracking-tight">
          How MailO Works
        </h1>
        <p className="text-base sm:text-lg text-base-content/65 max-w-xl mx-auto">
          Learn how we harness AI to turn simple points into beautifully formatted emails.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start pt-6">
        {/* Column 1: Step-by-Step Flow */}
        <div className="space-y-6">
          <h2 className="text-xl md:text-2xl font-bold border-b border-base-200 pb-3 flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6 text-primary" />
            <span>The Generation Process</span>
          </h2>

          <ul className="steps steps-vertical">
            <li className="step step-primary text-left pb-6">
              <div className="ml-4">
                <h4 className="font-bold text-base-content">1. Enter Recipient details</h4>
                <p className="text-sm text-base-content/60 mt-1">
                  Specify who you're emailing. The AI writes appropriate greetings and formal closings based on the recipient's name or title.
                </p>
              </div>
            </li>
            <li className="step step-primary text-left pb-6">
              <div className="ml-4">
                <h4 className="font-bold text-base-content">2. Describe your message</h4>
                <p className="text-sm text-base-content/60 mt-1">
                  Input raw thoughts, request details, or bullet points. Our AI restructures them into grammatically sound paragraphs.
                </p>
              </div>
            </li>
            <li className="step step-primary text-left pb-6">
              <div className="ml-4">
                <h4 className="font-bold text-base-content">3. Choose the perfect Tone</h4>
                <p className="text-sm text-base-content/60 mt-1">
                  Select between Professional for work emails, Simple & Direct for quick updates, or Friendly for warmer social correspondence.
                </p>
              </div>
            </li>
            <li className="step step-primary text-left">
              <div className="ml-4">
                <h4 className="font-bold text-base-content">4. Copy or Send immediately</h4>
                <p className="text-sm text-base-content/60 mt-1">
                  Review the structured draft. Copy to your clipboard or open a Gmail composition screen pre-populated with your draft.
                </p>
              </div>
            </li>
          </ul>
        </div>

        {/* Column 2: Supported Tones & Tech details */}
        <div className="space-y-8">
          {/* Tone Breakdowns */}
          <div className="card bg-base-100 border border-base-200 shadow-sm p-6 rounded-2xl space-y-4">
            <h3 className="text-lg font-bold text-base-content flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-secondary" />
              <span>Available Tones</span>
            </h3>

            <div className="space-y-3">
              <div className="collapse bg-base-200/50 border border-base-200 rounded-xl">
                <input type="radio" name="tone-accordion" defaultChecked />
                <div className="collapse-title text-sm font-semibold text-primary">
                  Professional Tone
                </div>
                <div className="collapse-content text-sm text-base-content/75">
                  <p>Designed for corporate communications, job requests, client correspondence, and formal inquiries. Generates polite, structured paragraphs with standard greetings and sign-offs.</p>
                </div>
              </div>

              <div className="collapse bg-base-200/50 border border-base-200 rounded-xl">
                <input type="radio" name="tone-accordion" />
                <div className="collapse-title text-sm font-semibold text-secondary">
                  Simple & Direct Tone
                </div>
                <div className="collapse-content text-sm text-base-content/75">
                  <p>Cuts the fluff. Ideal for teammates, fast updates, action items, or quick checks. Focuses on brief, easy-to-read lines and clear calls to action.</p>
                </div>
              </div>

              <div className="collapse bg-base-200/50 border border-base-200 rounded-xl">
                <input type="radio" name="tone-accordion" />
                <div className="collapse-title text-sm font-semibold text-accent">
                  Friendly Tone
                </div>
                <div className="collapse-content text-sm text-base-content/75">
                  <p>Warm, conversational, and lighthearted. Great for colleagues you know well, community emails, newsletters, or casual check-ins.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tech Stack card */}
          <div className="card bg-base-200/60 border border-base-300 p-6 rounded-2xl space-y-4">
            <h3 className="text-lg font-bold text-base-content flex items-center gap-2">
              <Terminal className="w-5 h-5 text-base-content/80" />
              <span>SaaS Stack Specifications</span>
            </h3>
            <ul className="text-sm space-y-2 text-base-content/85">
              <li className="flex items-center gap-2">
                <span className="badge badge-primary badge-xs"></span>
                <span><strong>UI Stack:</strong> React, Tailwind CSS, daisyUI</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="badge badge-secondary badge-xs"></span>
                <span><strong>Routing:</strong> React Router for clean views</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="badge badge-accent badge-xs"></span>
                <span><strong>AI Model:</strong> Google Gemini API integration</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="badge badge-neutral badge-xs"></span>
                <span><strong>Backend API:</strong> Java Spring Boot controller</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

