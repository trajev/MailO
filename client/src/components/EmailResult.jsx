import { LuCopy, LuCheck, LuSend, LuRotateCw, LuTrash2 } from 'react-icons/lu';

export default function EmailResult({
  toName,
  response,
  onCopy,
  onSend,
  onRegenerate,
  onClear,
  isCopied
}) {
  // Parse subject and body from the raw response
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

  const { subject, body } = getEmailParts();

  return (
    <div className="card bg-base-100 border border-base-200 shadow-sm overflow-hidden rounded-2xl animate-fade-in">
      {/* Card Header styling as an email mockup */}
      <div className="bg-base-200/60 px-6 py-4 border-b border-base-200 flex items-center justify-between">
        <h3 className="font-bold text-base-content/80 text-xs uppercase tracking-wider">Generated Draft</h3>
        <span className="badge badge-primary badge-sm font-medium">Ready</span>
      </div>

      <div className="p-6 space-y-4">
        {/* Recipient Field */}
        <div className="flex items-center gap-2 text-sm pb-3 border-b border-base-200">
          <span className="font-semibold text-base-content/50 w-16">To:</span>
          <span className="font-medium text-base-content/90">{toName}</span>
        </div>

        {/* Subject Field */}
        <div className="flex items-start gap-2 text-sm pb-3 border-b border-base-200">
          <span className="font-semibold text-base-content/50 w-16 shrink-0 mt-0.5">Subject:</span>
          <span className="font-semibold text-base-content/90">{subject || '(No subject generated)'}</span>
        </div>

        {/* Body Container */}
        <div className="pt-2">
          <label className="sr-only">Email Body</label>
          <div className="bg-base-200/40 p-4 rounded-xl text-base-content/90 text-sm leading-relaxed whitespace-pre-wrap min-h-48 border border-base-200">
            {body || response}
          </div>
        </div>
      </div>

      {/* Action Buttons Footer */}
      <div className="bg-base-200/40 px-6 py-4 border-t border-base-200 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onCopy}
            className="btn btn-outline btn-sm gap-2"
            title="Copy email to clipboard"
          >
            {isCopied ? (
              <>
                <LuCheck className="w-4 h-4 text-success animate-scale-in" />
                <span className="text-success font-medium">Copied!</span>
              </>
            ) : (
              <>
                <LuCopy className="w-4 h-4" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onSend}
            className="btn btn-primary btn-sm gap-2"
            title="Open in Gmail"
          >
            <LuSend className="w-4 h-4" />
            <span>Send Email</span>
          </button>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onRegenerate}
            className="btn btn-ghost btn-sm text-base-content/70 hover:text-primary gap-2"
            title="Regenerate draft with current options"
          >
            <LuRotateCw className="w-4 h-4" />
            <span>Regenerate</span>
          </button>

          <button
            type="button"
            onClick={onClear}
            className="btn btn-ghost btn-sm text-base-content/70 hover:text-error gap-2"
            title="Clear all fields and restart"
          >
            <LuTrash2 className="w-4 h-4" />
            <span>Clear</span>
          </button>
        </div>
      </div>
    </div>
  );
}

