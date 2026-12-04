export default function SplashScreen() {
  return (
    <div
      className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center overflow-hidden bg-ink text-cream"
      role="status"
      aria-label="Loading Lovaction Ministries"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(201,151,47,0.18),transparent_34%),radial-gradient(circle_at_15%_90%,rgba(191,52,56,0.14),transparent_30%)]" />
      <div className="absolute left-1/2 top-1/2 h-[min(72vw,31rem)] w-[min(72vw,31rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/10 animate-ping [animation-duration:3.5s]" />
      <div className="absolute left-1/2 top-1/2 h-[min(58vw,25rem)] w-[min(58vw,25rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/20" />

      <div className="relative flex flex-col items-center px-6 text-center">
        <div className="relative flex h-40 w-40 items-center justify-center sm:h-48 sm:w-48">
          <div className="absolute inset-0 rounded-full bg-gold/10 blur-2xl" />
          <img
            src="/images/lovaction-logo.png"
            alt="Lovaction Ministries"
            className="relative h-full w-full rounded-full object-cover shadow-[0_0_55px_rgba(201,151,47,0.24)]"
          />
        </div>
        <p className="mt-7 font-display text-xl font-semibold tracking-wide text-cream sm:text-2xl">
          Lovaction Ministries
        </p>
        <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-light/80">
          Love in Action, Hope for All
        </p>
        <div className="mt-8 h-1 w-32 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-[splash-progress_1.4s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-crimson via-gold to-gold-light" />
        </div>
        <p className="mt-3 text-[10px] text-cream/35">Preparing your experience</p>
      </div>
    </div>
  );
}
