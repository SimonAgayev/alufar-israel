const stats = [
  { value: "15+", label: "שנות ניסיון", icon: "shield" },
  { value: "30+", label: "פרויקטים שהושלמו", icon: "building" },
  { value: "5+", label: "מדינות", icon: "globe" }
];

function StatIcon({ type }: { type: string }) {
  if (type === "globe") {
    return (
      <svg viewBox="0 0 32 32" className="h-8 w-8 text-[#B89B6A] sm:h-10 sm:w-10" fill="none" stroke="currentColor" strokeWidth="1.35">
        <circle cx="16" cy="16" r="11" />
        <path d="M5 16h22M16 5c3 3 4.5 6.7 4.5 11S19 24 16 27M16 5c-3 3-4.5 6.7-4.5 11S13 24 16 27" />
      </svg>
    );
  }

  if (type === "shield") {
    return (
      <svg viewBox="0 0 32 32" className="h-8 w-8 text-[#B89B6A] sm:h-10 sm:w-10" fill="none" stroke="currentColor" strokeWidth="1.35">
        <path d="M16 4 26 8v7c0 6.2-4 10.4-10 13-6-2.6-10-6.8-10-13V8l10-4Z" />
        <path d="m12 16 3 3 6-7" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8 text-[#B89B6A] sm:h-10 sm:w-10" fill="none" stroke="currentColor" strokeWidth="1.35">
      <path d="M7 27V9h8v18M17 27V5h8v22M4 27h24" />
      <path d="M10 13h2M10 17h2M10 21h2M20 9h2M20 13h2M20 17h2M20 21h2" />
    </svg>
  );
}

export function StatsStrip() {
  return (
    <section aria-label="נתוני ALUFAR" className="bg-[#F5F2EC] py-6 text-[#1F1F1F] sm:py-12">
      <div className="mx-auto grid max-w-4xl grid-cols-3 px-4 sm:px-8" dir="ltr">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className="relative flex min-h-[5.75rem] flex-col items-center justify-center gap-2 px-2 text-center sm:min-h-28 sm:gap-3 sm:px-8"
          >
            {index > 0 ? (
              <span className="absolute left-0 top-1/2 h-16 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-[#D8CEC0] to-transparent sm:h-20" />
            ) : null}
            <StatIcon type={stat.icon} />
            <strong className="text-[clamp(1.9rem,8.3vw,2.5rem)] font-light leading-none tracking-normal text-[#1F1F1F] sm:text-5xl" dir="ltr">
              {stat.value}
            </strong>
            <span className="max-w-[74px] text-xs font-normal leading-[1.25] text-[#1F1F1F] sm:max-w-[106px] sm:text-sm" dir="rtl">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
