import { LuSparkles, LuUser, LuFileText, LuSlidersHorizontal } from 'react-icons/lu';

const TONES = [
  { id: 'PROFESSIONAL', label: 'Professional', description: 'Formal, polite, business-appropriate' },
  { id: 'SIMPLE', label: 'Simple & Direct', description: 'Clear, concise, straight to the point' },
  { id: 'FRIENDLY', label: 'Friendly', description: 'Warm, approachable, casual conversation' }
];

export default function EmailForm({
  toName,
  setToName,
  description,
  setDescription,
  tone,
  setTone,
  onSubmit,
  isLoading
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="card bg-base-100 p-6 sm:p-8 rounded-2xl border border-base-200 shadow-sm space-y-6">
      {/* Recipient Input */}
      <div className="form-control w-full space-y-1.5">
        <label className="label py-0">
          <span className="label-text font-semibold text-base-content flex items-center gap-1.5">
            <LuUser className="w-4 h-4 text-primary" />
            Recipient Name
          </span>
          <span className="label-text-alt text-base-content/50">Required</span>
        </label>
        <input
          type="text"
          value={toName}
          onChange={(e) => setToName(e.target.value)}
          placeholder="e.g. John, Hiring Manager, Support Team"
          className="input input-bordered w-full focus:outline-primary/50 text-base"
          disabled={isLoading}
          required
        />
      </div>

      {/* Description Input */}
      <div className="form-control w-full space-y-1.5">
        <label className="label py-0">
          <span className="label-text font-semibold text-base-content flex items-center gap-1.5">
            <LuFileText className="w-4 h-4 text-primary" />
            What is this email about?
          </span>
          <span className="label-text-alt text-base-content/50">Required</span>
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g. asking for a 2-day leave to attend a cousin's wedding starting tomorrow"
          className="textarea textarea-bordered w-full h-32 text-base focus:outline-primary/50 resize-y"
          disabled={isLoading}
          required
        />
      </div>

      {/* Tone Selection */}
      <div className="form-control w-full space-y-1.5">
        <label className="label py-0">
          <span className="label-text font-semibold text-base-content flex items-center gap-1.5">
            <LuSlidersHorizontal className="w-4 h-4 text-primary" />
            Select Tone
          </span>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          {TONES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTone(t.id)}
              disabled={isLoading}
              className={`flex flex-col items-start p-3.5 rounded-xl border text-left transition-all ${
                tone === t.id
                  ? 'border-primary bg-primary/10 ring-1 ring-primary'
                  : 'border-base-300 bg-base-100 hover:bg-base-200/50 hover:border-base-300'
              }`}
            >
              <span className={`font-semibold text-sm ${tone === t.id ? 'text-primary' : 'text-base-content'}`}>
                {t.label}
              </span>
              <span className="text-xs text-base-content/60 mt-1 line-clamp-2">
                {t.description}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={isLoading || !toName.trim() || !description.trim()}
          className="btn btn-primary w-full flex items-center justify-center gap-2 font-medium"
        >
          {isLoading ? (
            <>
              <span className="loading loading-spinner loading-sm"></span>
              Generating Draft...
            </>
          ) : (
            <>
              <LuSparkles className="w-5 h-5" />
              Generate AI Email
            </>
          )}
        </button>
      </div>
    </form>
  );
}

