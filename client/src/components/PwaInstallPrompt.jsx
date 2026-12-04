import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

const DISMISSED_KEY = "lovaction-install-prompt-dismissed";

export default function PwaInstallPrompt() {
  const [installEvent, setInstallEvent] = useState(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [ios, setIos] = useState(false);

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;
    const mobile = /Android|iPhone|iPad|iPod/i.test(window.navigator.userAgent);
    const isIos = /iPhone|iPad|iPod/i.test(window.navigator.userAgent);

    if (standalone || !mobile || window.sessionStorage.getItem(DISMISSED_KEY)) return undefined;

    setIos(isIos);
    const timer = window.setTimeout(() => {
      if (isIos) setShowPrompt(true);
    }, 900);

    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setInstallEvent(event);
      window.setTimeout(() => setShowPrompt(true), 900);
    };

    const handleInstalled = () => {
      setShowPrompt(false);
      setInstallEvent(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleInstalled);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  if (!showPrompt) return null;

  const dismiss = () => {
    window.sessionStorage.setItem(DISMISSED_KEY, "true");
    setShowPrompt(false);
  };

  const install = async () => {
    if (!installEvent) return;
    await installEvent.prompt();
    setInstallEvent(null);
    setShowPrompt(false);
  };

  return (
    <div className="fixed inset-x-4 bottom-4 z-[70] mx-auto max-w-sm rounded-2xl border border-gold/25 bg-ink p-4 text-cream shadow-2xl sm:right-5 sm:left-auto">
      <button
        type="button"
        onClick={dismiss}
        className="absolute right-3 top-3 rounded-full p-1 text-cream/45 hover:bg-white/10 hover:text-cream"
        aria-label="Close install prompt"
      >
        <X size={16} />
      </button>
      <div className="flex items-start gap-3 pr-5">
        <img src="/images/lovaction-logo.png" alt="" className="h-12 w-12 shrink-0 rounded-xl object-cover" />
        <div>
          <p className="font-display text-base font-semibold">Use Lovaction like an app</p>
          <p className="mt-1 text-[11px] leading-relaxed text-cream/55">
            {ios
              ? "Tap Share, then Add to Home Screen to install Lovaction on your phone."
              : "Install Lovaction Ministries on your phone for quick access from your home screen."}
          </p>
        </div>
      </div>
      {!ios && (
        <button
          type="button"
          onClick={install}
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-4 py-2.5 text-xs font-semibold text-ink transition hover:bg-gold-light"
        >
          <Download size={15} />
          Install app
        </button>
      )}
    </div>
  );
}
