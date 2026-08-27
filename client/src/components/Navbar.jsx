import { NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { LuMail } from 'react-icons/lu';

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `btn btn-ghost btn-sm normal-case font-medium ${
      isActive ? 'btn-active text-primary font-semibold' : 'text-base-content/80'
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `font-medium ${isActive ? 'active text-primary font-semibold' : 'text-base-content/80'}`;

  return (
    <div className="navbar bg-base-100 border-b border-base-200 sticky top-0 z-50 px-4 sm:px-8">
      <div className="flex-1">
        <NavLink to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-primary transition-opacity hover:opacity-90">
          <div className="bg-primary/10 p-2 rounded-xl">
            <LuMail className="w-5 h-5 text-primary" />
          </div>
          <span>Mail<span className="text-secondary">O</span></span>
        </NavLink>
      </div>
      <div className="flex-none gap-2">
        <ul className="menu menu-horizontal px-1 gap-1 hidden sm:flex">
          <li>
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/generate" className={linkClass}>
              Email Generator
            </NavLink>
          </li>
          <li>
            <NavLink to="/features" className={linkClass}>
              Features
            </NavLink>
          </li>
        </ul>

        {/* Mobile dropdown menu */}
        <div className="dropdown dropdown-end sm:hidden">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle" aria-label="Toggle Navigation Menu">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
            </svg>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-lg bg-base-100 rounded-2xl w-52 border border-base-200">
            <li><NavLink to="/" className={mobileLinkClass}>Home</NavLink></li>
            <li><NavLink to="/generate" className={mobileLinkClass}>Email Generator</NavLink></li>
            <li><NavLink to="/features" className={mobileLinkClass}>Features</NavLink></li>
          </ul>
        </div>

        <ThemeToggle />
      </div>
    </div>
  );
}

