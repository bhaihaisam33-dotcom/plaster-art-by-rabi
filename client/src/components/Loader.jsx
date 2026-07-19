const Loader = ({ fullScreen = false, label = "Loading" }) => {
  const wrapperClass = fullScreen
    ? "min-h-[60vh] flex items-center justify-center"
    : "flex items-center justify-center py-10";

  return (
    <div className={wrapperClass}>
      <div className="flex flex-col items-center gap-3">
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 rounded-full border-2 border-bronze/15" />
          <div className="absolute inset-0 rounded-full border-2 border-bronze border-t-transparent animate-spin" />
          <div className="absolute inset-[7px] rounded-full bg-bronze/10" />
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-clay-muted">
          {label}
        </span>
      </div>
    </div>
  );
};

export default Loader;
