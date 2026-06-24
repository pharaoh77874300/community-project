import { Button } from "@/components/ui/button";
import { LogOut, Timer } from "lucide-react";

interface IdleTimeoutModalProps {
  open: boolean;
  onStayActive: () => void;
  onLogout: () => void;
}

export function IdleTimeoutModal({
  open,
  onStayActive,
  onLogout,
}: IdleTimeoutModalProps) {
  if (!open) return null;

  return (
    <dialog
      open
      className="fixed inset-0 bg-foreground/40 backdrop-blur-sm flex items-center justify-center z-[10000] m-0 p-0 w-full h-full max-w-none max-h-none border-0"
      data-ocid="idle_timeout.modal"
      aria-modal="true"
      aria-labelledby="idle-timeout-title"
    >
      <div className="bg-card border border-border rounded-xl shadow-2xl p-6 w-full max-w-sm mx-4 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex flex-col items-center text-center gap-4">
          <div className="flex items-center justify-center size-12 rounded-full bg-destructive/10 text-destructive">
            <Timer className="size-6" />
          </div>

          <div>
            <h3
              id="idle-timeout-title"
              className="text-lg font-semibold font-display text-foreground"
            >
              Session Timeout Warning
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              You have been inactive for a while. You will be logged out in 30
              seconds for security.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <Button
              variant="outline"
              className="flex-1 gap-2"
              onClick={onLogout}
              data-ocid="idle_timeout.logout_button"
            >
              <LogOut className="size-4" />
              Log Out Now
            </Button>
            <Button
              className="flex-1 gap-2"
              onClick={onStayActive}
              data-ocid="idle_timeout.stay_active_button"
            >
              <Timer className="size-4" />
              Stay Active
            </Button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
