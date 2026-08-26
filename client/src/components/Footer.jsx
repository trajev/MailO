import { NavLink } from 'react-router-dom';
import { Mail, Heart } from 'lucide-react';

const GithubIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="footer footer-center p-8 bg-base-200 text-base-content border-t border-base-300 rounded-t-2xl mt-auto">
      <aside className="grid grid-flow-col gap-4 items-center">
        <NavLink to="/" className="flex items-center gap-1.5 font-bold text-lg text-primary transition-opacity hover:opacity-90">
          <Mail className="w-5 h-5" />
          <span>Mail<span className="text-secondary">O</span></span>
        </NavLink>
        <span className="text-base-content/30">|</span>
        <NavLink to="/generate" className="link link-hover text-sm font-medium text-base-content/80 hover:text-primary">Generator</NavLink>
        <span className="text-base-content/30">|</span>
        <NavLink to="/features" className="link link-hover text-sm font-medium text-base-content/80 hover:text-primary">Features</NavLink>
      </aside>
      <nav>
        <div className="grid grid-flow-col gap-4 text-base-content/60">
          <a
            href="https://github.com/trajev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors p-1"
            aria-label="GitHub Repository"
          >
            <GithubIcon className="w-5 h-5" />
          </a>
        </div>
      </nav>
      <aside className="text-xs sm:text-sm text-base-content/60 space-y-1">
        <p className="flex items-center gap-1 justify-center">
          Made with <Heart className="w-4 h-4 text-error fill-current animate-pulse" /> for modern professionals.
        </p>
        <p>© {new Date().getFullYear()} MailO. All rights reserved.</p>
      </aside>
    </footer>
  );
}
