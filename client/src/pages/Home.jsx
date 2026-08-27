import { Link } from 'react-router-dom';
import { LuSparkles, LuMail, LuSend, LuShieldCheck, LuZap } from 'react-icons/lu';

export default function Home() {
  return (
    <div className="space-y-16 md:space-y-24">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto space-y-6 pt-4 md:pt-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase">
          <LuSparkles className="w-4 h-4" />
          <span>AI-Powered Email Writer</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-base-content leading-none">
          Write perfect emails <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            in seconds, not hours
          </span>
        </h1>

        <p className="text-lg md:text-xl text-base-content/70 leading-relaxed max-w-2xl mx-auto">
          MailO utilizes Google Gemini AI to draft professional, simple, or friendly emails tailored to your recipient. Stop staring at a blank template.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link to="/generate" className="btn btn-primary btn-md sm:btn-lg px-8 flex items-center gap-2">
            <LuSparkles className="w-5 h-5" />
            <span>Generate Email</span>
          </Link>
          <Link to="/features" className="btn btn-outline btn-md sm:btn-lg px-8">
            <span>Learn How It Works</span>
          </Link>
        </div>
      </div>

      {/* Feature Highlights Grid */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold">Why choose MailO?</h2>
          <p className="text-sm text-base-content/65 mt-2">Everything you need to write communication that gets results.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="card bg-base-100 border border-base-200 shadow-sm hover:shadow-md transition-shadow rounded-2xl">
            <div className="card-body space-y-2">
              <div className="bg-primary/10 text-primary p-3 rounded-xl w-fit">
                <LuSparkles className="w-6 h-6" />
              </div>
              <h3 className="card-title text-lg font-bold text-base-content">Contextual AI Intelligence</h3>
              <p className="text-sm text-base-content/65 leading-relaxed">
                Input a simple phrase like "request leave" and watch the AI write a structured email containing a subject line and polite formatting.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="card bg-base-100 border border-base-200 shadow-sm hover:shadow-md transition-shadow rounded-2xl">
            <div className="card-body space-y-2">
              <div className="bg-secondary/10 text-secondary p-3 rounded-xl w-fit">
                <LuMail className="w-6 h-6" />
              </div>
              <h3 className="card-title text-lg font-bold text-base-content">Seamless Gmail Integration</h3>
              <p className="text-sm text-base-content/65 leading-relaxed">
                Export generated emails directly to a Gmail draft. Opens the official composer layout with prefilled subject, body, and recipient.
              </p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="card bg-base-100 border border-base-200 shadow-sm hover:shadow-md transition-shadow rounded-2xl">
            <div className="card-body space-y-2">
              <div className="bg-accent/10 text-accent p-3 rounded-xl w-fit">
                <LuZap className="w-6 h-6" />
              </div>
              <h3 className="card-title text-lg font-bold text-base-content">Tone Fine-Tuning</h3>
              <p className="text-sm text-base-content/65 leading-relaxed">
                Adjust tone on the fly. Switch between Professional for business, Simple for quick updates, or Friendly for casual contacts.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Trust banner */}
      <div className="p-8 md:p-12 rounded-3xl bg-base-200/60 border border-base-300 text-center space-y-4">
        <LuShieldCheck className="w-12 h-12 text-primary mx-auto" />
        <h3 className="text-xl font-bold">100% Privacy Focused</h3>
        <p className="text-sm text-base-content/60 max-w-lg mx-auto">
          Your input content is processed directly through secure API endpoints. We do not index or store any text you enter or emails you create.
        </p>
      </div>
    </div>
  );
}

