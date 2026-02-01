export default function HighlightBanner() {
  return (
    <section className="mx-auto mt-10 flex max-w-[1180px] items-center justify-between rounded-full bg-[#f5f8fb] px-8 py-5 shadow-[0_10px_25px_rgba(15,23,42,0.05)]">
      <div className="flex items-center gap-3 text-base font-semibold text-slate-800">
        <span className="text-2xl">👋</span>
        experience smart intimacy like never before
      </div>
      <button
        className="rounded-full bg-gradient-to-r from-[#6476f3] to-[#6f77d9] px-6 py-2 text-sm font-semibold text-white shadow-[0_10px_20px_rgba(100,118,243,0.25)] transition hover:-translate-y-0.5 hover:brightness-95"
        type="button"
      >
        Start 14 Days Free Trial
      </button>
    </section>
  );
}
