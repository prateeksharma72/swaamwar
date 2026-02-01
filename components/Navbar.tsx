const NavLink = ({ label }: { label: string }) => (
  <button
    className="text-sm font-medium text-slate-700 transition-colors hover:text-slate-900"
    type="button"
  >
    {label}
  </button>
);

export default function Navbar() {
  return (
    <header className="w-full pt-6">
      <div className="mx-auto flex max-w-[1180px] items-center justify-center">
        <nav className="flex w-full items-center justify-between rounded-full border border-[#f0e9e4] bg-white/90 px-6 py-3 shadow-[0_12px_30px_rgba(31,41,55,0.08)] backdrop-blur">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1f2937] text-white">
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M10 2.5c2.9 0 5.25 2.35 5.25 5.25S12.9 13 10 13 4.75 10.65 4.75 7.75 7.1 2.5 10 2.5Zm0 10.5c3.1 0 6 1.55 6 3.5v1.5H4v-1.5c0-1.95 2.9-3.5 6-3.5Z" />
              </svg>
            </span>
            Swayamvar
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <NavLink label="Home" />
            <button
              className="flex items-center gap-1 text-sm font-medium text-slate-900"
              type="button"
              aria-haspopup="true"
            >
              Services
              <svg className="h-3 w-3" viewBox="0 0 16 16" fill="none">
                <path
                  d="M4 6l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <NavLink label="Our Solution" />
            <NavLink label="About Us" />
            <NavLink label="Contact Us" />
          </div>
        </nav>
      </div>
    </header>
  );
}
