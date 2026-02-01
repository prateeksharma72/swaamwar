import Image from "next/image";

export default function ProfileCard() {
  return (
    <section className="mx-auto mt-12 max-w-[1180px]">
      <div className="rounded-[36px] border border-[#f1e7e3] bg-white px-10 py-10 shadow-[0_28px_55px_rgba(15,23,42,0.08)]">
        <div className="flex items-start justify-between gap-10">
          <div className="flex-1">
            <h2 className="text-2xl font-semibold text-slate-900">Profile of the week</h2>
            <div className="mt-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f3f4f6]">
                <span className="text-sm font-semibold text-slate-700">PS</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Prateek Sharma</p>
                <p className="text-sm text-slate-500">
                  29 Years, Business, SHUBHAM – The Fashion Mall
                </p>
              </div>
            </div>
            <div className="mt-6 border-t border-[#f0e9e4] pt-6">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111827] text-white">
                  <svg viewBox="0 0 24 24" className="h-4 w-4">
                    <path
                      d="M12 14.5c3.3 0 6-1.6 6-3.6V7.8c0-.8-.5-1.6-1.4-2L12 3 7.4 5.8C6.5 6.2 6 7 6 7.8v3.1c0 2 2.7 3.6 6 3.6z"
                      fill="currentColor"
                    />
                    <path
                      d="M8.5 20.5h7"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                Education: B.E. (Mechanical Engineer), Sinhgad College of Engineering, Pune
              </div>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <div className="rounded-full border border-[#ced6f6] bg-[#e8ecff] px-4 py-1 text-xs font-semibold text-[#4f5dc7]">
                Male
              </div>
              <div className="rounded-full border border-[#e5e7eb] bg-white px-4 py-1 text-xs font-semibold text-slate-500">
                Female
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end gap-4">
            <Image
              alt="Profile"
              src="/profile-photo.svg"
              width={220}
              height={220}
              className="rounded-[28px] object-cover"
            />
            <button
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6c78e8] to-[#6f77d9] px-5 py-2 text-sm font-semibold text-white shadow-[0_10px_20px_rgba(108,120,232,0.28)] transition hover:-translate-y-0.5 hover:brightness-95"
              type="button"
            >
              View profile
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20">
                <svg viewBox="0 0 16 16" className="h-3 w-3" fill="currentColor">
                  <path d="M8 3.3 12.7 8 8 12.7 7 11.7 10 8 7 4.3z" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
