"use client";

import { useEffect, useState } from "react";
import { MonitorDown } from "lucide-react";
import { Button } from "@/components/ui/button";

type InstallPromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };

/**
 * Quiet "Install ShootPortal" button: only shown when the browser offers installation
 * (beforeinstallprompt) and the app isn't already installed. Never pops up on its own.
 */
export function StudioInstallHint() {
  const [prompt, setPrompt] = useState<InstallPromptEvent | null>(null);
  useEffect(() => {
    if (window.matchMedia("(display-mode: standalone)").matches) return;
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPrompt(event as InstallPromptEvent);
    };
    const onInstalled = () => setPrompt(null);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);
  if (!prompt) return null;
  return (
    <Button
      variant="outline"
      size="sm"
      title="Open ShootPortal in its own window. Editing speed is the same as in the browser."
      onClick={async () => {
        await prompt.prompt();
        await prompt.userChoice.catch(() => undefined);
        setPrompt(null);
      }}
    >
      <MonitorDown className="h-4 w-4" /> Install ShootPortal
    </Button>
  );
}
