const Stat = ({ value, label }: { value: string; label: string }) => (
  <div className="flex flex-col gap-2">
    <span className="text-3xl font-bold text-slate-900">{value}</span>
    <span className="text-sm text-slate-500">{label}</span>
  </div>
);

export default function StatsRow() {
  return (
    <section className="mx-auto mt-12 grid max-w-[1180px] grid-cols-1 gap-10 border-b border-transparent pb-4 sm:grid-cols-3">
      <Stat value="15k+" label="Dates and matches made everyday" />
      <Stat value="1,456" label="New members signup every day" />
      <Stat value="1M+" label="Members from around the world" />
    </section>
  );
}
