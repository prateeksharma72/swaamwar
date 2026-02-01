import Image from "next/image";

const DecorativeIcon = ({
  children,
  className,
  filled,
}: {
  children: React.ReactNode;
  className: string;
  filled?: boolean;
}) => (
  <div
    className={`flex h-10 w-10 items-center justify-center rounded-full ${
      filled ? "bg-[#ef233c] text-white" : "bg-white text-[#ef233c]"
    } shadow-[0_10px_20px_rgba(239,35,60,0.12)] ${className}`}
  >
    {children}
  </div>
);

export default function HeroSection() {
  return (
    <section className="relative mx-auto mt-12 flex max-w-[1180px] items-center justify-between gap-10">
      <div className="max-w-[560px]">
        <p className="mb-4 text-sm font-semibold text-[#f28c4b]">
          Because you deserve better!
        </p>
        <h1 className="text-5xl font-semibold leading-[1.05] text-slate-900 md:text-[56px]">
          Get noticed for{" "}
          <span className="font-extrabold text-[#f28c4b]">who</span> you are,
          <span className="text-[#f28c4b]"> not what</span> you look like.
        </h1>
        <p className="mt-6 text-base leading-7 text-slate-500">
          You&apos;re more than just a photo. You have stories to tell, and
          passions to share, and things to talk about that are more interesting
          than the weather. Because you deserve what dating deserves: better.
        </p>
        <div className="mt-8 flex w-full max-w-[420px] items-center gap-3 rounded-full bg-white p-2 shadow-[0_18px_35px_rgba(15,23,42,0.08)] focus-within:ring-2 focus-within:ring-[#f28c4b]/40">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f7f2ee]">
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#a8a8b3]">
              <path
                d="M3 7.5v9a2.5 2.5 0 0 0 2.5 2.5h13A2.5 2.5 0 0 0 21 16.5v-9"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="m4.5 8.25 7.1 5.2c.8.6 1.9.6 2.7 0l7.2-5.2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <input
            aria-label="Email address"
            placeholder="Enter your email"
            className="flex-1 bg-transparent text-sm text-slate-600 placeholder:text-slate-400 focus:outline-none"
            type="email"
          />
          <button
            className="rounded-full bg-gradient-to-r from-[#f39c5a] to-[#f28c4b] px-6 py-2 text-sm font-semibold text-white shadow-[0_8px_16px_rgba(242,140,75,0.35)] transition hover:-translate-y-0.5 hover:brightness-95"
            type="button"
          >
            Get Started
          </button>
        </div>
      </div>
      <div className="relative flex-1">
        <div className="absolute -right-12 -top-24 h-[520px] w-[520px] rounded-[80px] bg-[#f8f1ee]" />
        <div className="absolute -right-6 -top-28 h-[520px] w-[520px] rounded-[80px] bg-[radial-gradient(circle_at_top_left,#ffffff_0%,#fdf7f4_45%,#fdf7f4_100%)]" />
        <div className="absolute -right-10 -top-16 h-[520px] w-[520px] rounded-[80px] border border-[#f5e1d6]" />
        <div className="relative z-10 flex items-center justify-center">
          <div className="absolute inset-x-16 bottom-0 h-24 rounded-full bg-[radial-gradient(circle,#f8dcd1_0%,#fdf7f4_60%)] blur-xl" />
          <Image
            alt="Happy couple illustration"
            src="/couple-illustration.svg"
            width={420}
            height={520}
            className="relative z-10"
            priority
          />
        </div>
        <DecorativeIcon className="absolute left-24 top-6" filled>
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
            <path d="M12 21s-6.7-4.3-9.2-7.9C.5 10.1 2 6.5 5.7 6.2c2-.2 3.5 1 4.3 2 0 0 1.5-2.2 4.2-2 3.7.3 5.2 3.9 2.9 6.9C18.7 16.7 12 21 12 21z" />
          </svg>
        </DecorativeIcon>
        <DecorativeIcon className="absolute right-10 top-8">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
            <path d="M12 3l3 6 6 .8-4.5 4.3 1.1 6-5.6-3-5.6 3 1.1-6L3 9.8 9 9l3-6z" />
          </svg>
        </DecorativeIcon>
        <DecorativeIcon className="absolute right-20 top-32" filled>
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
            <path d="M7 10a2 2 0 1 1 4 0c0 1.1-2 3-2 3s-2-1.9-2-3zm6.5-3.5a2.5 2.5 0 1 1 5 0c0 1.4-2.5 3.8-2.5 3.8S13.5 7.9 13.5 6.5z" />
          </svg>
        </DecorativeIcon>
        <DecorativeIcon className="absolute left-32 top-32">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
            <path d="M16 3c-1.7 0-3.1.9-4 2.3C11.1 3.9 9.7 3 8 3 5.2 3 3 5.2 3 8c0 5 9 13 9 13s9-8 9-13c0-2.8-2.2-5-5-5z" />
          </svg>
        </DecorativeIcon>
      </div>
    </section>
  );
}
