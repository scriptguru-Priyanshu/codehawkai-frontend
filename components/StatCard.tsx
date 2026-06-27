type StatCardProps = {
  label: string;
  value: string | number;
  description?: string;
};

export function StatCard({ label, value, description }: StatCardProps) {
  return (
    <div className="group rounded-[1.6rem] border border-white/80 bg-white/75 p-5 shadow-xl shadow-slate-200/60 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-2xl">
      <p className="text-sm font-semibold text-slate-500">{label}</p>

      <h3 className="mt-3 text-4xl font-black tracking-tight text-slate-950">
        {value}
      </h3>

      {description && (
        <p className="mt-2 text-sm text-slate-500">{description}</p>
      )}
    </div>
  );
}