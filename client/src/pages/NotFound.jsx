import { Link } from 'react-router-dom';
import { MailQuestion, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-16 md:py-24 text-center space-y-6">
      <div className="bg-primary/10 text-primary p-6 rounded-full mb-2">
        <MailQuestion className="w-16 h-16" />
      </div>

      <div className="space-y-2">
        <h1 className="text-4xl font-extrabold tracking-tight">404 - Page Not Found</h1>
        <p className="text-sm sm:text-base text-base-content/65 max-w-sm mx-auto">
          The link you followed may be broken, or the page may have been removed. Let's get you back.
        </p>
      </div>

      <div className="pt-2">
        <Link to="/" className="btn btn-primary gap-2">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}

