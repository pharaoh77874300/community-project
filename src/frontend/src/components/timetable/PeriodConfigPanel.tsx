import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  type GlobalPeriodConfig,
  useApplyGlobalPeriodConfigToAll,
  useGlobalPeriodConfig,
  useSetGlobalPeriodConfig,
} from "@/hooks/useTimetable";
import { Globe, Plus, RefreshCw, Save, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

/** Compute end time from start + duration (minutes) */
function addMinutes(time: string, minutes: number): string {
  if (!time) return "";
  const [h, m] = time.split(":").map(Number);
  const total = h * 60 + m + minutes;
  const eh = Math.floor(total / 60) % 24;
  const em = total % 60;
  return `${String(eh).padStart(2, "0")}:${String(em).padStart(2, "0")}`;
}

function buildDefaults(): GlobalPeriodConfig[] {
  const configs: GlobalPeriodConfig[] = [];
  let mins = 8 * 60; // 08:00
  for (let i = 1; i <= 8; i++) {
    const sh = Math.floor(mins / 60);
    const sm = mins % 60;
    const start = `${String(sh).padStart(2, "0")}:${String(sm).padStart(2, "0")}`;
    const end = addMinutes(start, 45);
    configs.push({
      periodNumber: i,
      periodLabel: `Period ${i}`,
      startTime: start,
      endTime: end,
      isBreak: false,
    });
    mins += 45;
    if (i === 4) {
      const bh = Math.floor(mins / 60);
      const bm = mins % 60;
      const bStart = `${String(bh).padStart(2, "0")}:${String(bm).padStart(2, "0")}`;
      const bEnd = addMinutes(bStart, 20);
      configs.push({
        periodNumber: -(configs.filter((c) => c.isBreak).length + 1),
        periodLabel: "Lunch Break",
        startTime: bStart,
        endTime: bEnd,
        isBreak: true,
      });
      mins += 20;
    }
  }
  return configs;
}

export function PeriodConfigPanel() {
  const { data: savedConfigs = [], isLoading } = useGlobalPeriodConfig();
  const setGlobalConfig = useSetGlobalPeriodConfig();
  const applyToAll = useApplyGlobalPeriodConfigToAll();
  const [configs, setConfigs] = useState<GlobalPeriodConfig[]>([]);
  const [dirty, setDirty] = useState(false);

  // Sync from server once loaded
  useEffect(() => {
    if (!isLoading) {
      setConfigs(savedConfigs.length ? [...savedConfigs] : buildDefaults());
      setDirty(false);
    }
  }, [isLoading, savedConfigs]);

  const update = (idx: number, patch: Partial<GlobalPeriodConfig>) => {
    setConfigs((prev) =>
      prev.map((c, i) => (i === idx ? { ...c, ...patch } : c)),
    );
    setDirty(true);
  };

  const addPeriod = () => {
    const last = configs.filter((c) => !c.isBreak).at(-1);
    const prevEnd = last?.endTime ?? "08:00";
    const start = prevEnd;
    const end = addMinutes(start, 45);
    const nextNum =
      Math.max(
        1,
        ...configs.filter((c) => !c.isBreak).map((c) => c.periodNumber),
      ) + 1;
    setConfigs((prev) => [
      ...prev,
      {
        periodNumber: nextNum,
        periodLabel: `Period ${nextNum}`,
        startTime: start,
        endTime: end,
        isBreak: false,
      },
    ]);
    setDirty(true);
  };

  const addBreak = () => {
    const last = configs.at(-1);
    const prevEnd = last?.endTime ?? "10:30";
    const start = prevEnd;
    const end = addMinutes(start, 20);
    const bCount = configs.filter((c) => c.isBreak).length + 1;
    setConfigs((prev) => [
      ...prev,
      {
        periodNumber: -bCount,
        periodLabel: "Break",
        startTime: start,
        endTime: end,
        isBreak: true,
      },
    ]);
    setDirty(true);
  };

  const remove = (idx: number) => {
    setConfigs((prev) => prev.filter((_, i) => i !== idx));
    setDirty(true);
  };

  const resetDefaults = () => {
    setConfigs(buildDefaults());
    setDirty(true);
  };

  const handleSave = async () => {
    try {
      await setGlobalConfig.mutateAsync(configs);
      setDirty(false);
      toast.success("Global period configuration saved.");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to save.");
    }
  };

  const handleApplyToAll = async () => {
    try {
      if (dirty) await setGlobalConfig.mutateAsync(configs);
      await applyToAll.mutateAsync();
      setDirty(false);
      toast.success("Period config applied to all classes!");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to apply.");
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-2">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-10 w-full" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <h3 className="text-sm font-semibold flex items-center gap-1.5">
            <Globe className="h-4 w-4 text-primary" />
            Global Period Configuration
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Configure once — applies to all classes automatically.
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={resetDefaults}
            data-ocid="period-config.reset_button"
          >
            <RefreshCw className="h-3.5 w-3.5 mr-1" /> Reset
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={handleSave}
            disabled={!dirty || setGlobalConfig.isPending}
            data-ocid="period-config.save_button"
          >
            <Save className="h-3.5 w-3.5 mr-1" /> Save Config
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={handleApplyToAll}
            disabled={applyToAll.isPending || setGlobalConfig.isPending}
            data-ocid="period-config.apply_all_button"
          >
            <Globe className="h-3.5 w-3.5 mr-1" />
            {applyToAll.isPending ? "Applying…" : "Apply to All Classes"}
          </Button>
        </div>
      </div>

      {/* Period rows */}
      <div className="space-y-2 max-h-[28rem] overflow-y-auto pr-1">
        {configs.map((cfg, idx) => (
          <div
            key={`${cfg.periodNumber}-${idx}`}
            className={`flex items-end gap-2 p-2 rounded-lg border flex-wrap ${
              cfg.isBreak
                ? "bg-amber-50 border-amber-200 dark:bg-amber-950/20 dark:border-amber-800"
                : "bg-card border-border"
            }`}
          >
            {/* Type badge */}
            <div className="flex flex-col gap-1 w-16 flex-shrink-0">
              <Badge
                variant={cfg.isBreak ? "secondary" : "outline"}
                className="text-[10px] px-1.5 py-0 self-start"
              >
                {cfg.isBreak ? "Break" : `P${cfg.periodNumber}`}
              </Badge>
            </div>

            {/* Label */}
            <div className="flex flex-col gap-1">
              <Label className="text-[10px]">Label</Label>
              <Input
                value={cfg.periodLabel}
                onChange={(e) => update(idx, { periodLabel: e.target.value })}
                className="h-7 text-xs w-28"
                data-ocid={`period-config.label_input.${idx}`}
              />
            </div>

            {/* Start time */}
            <div className="flex flex-col gap-1">
              <Label className="text-[10px]">Start</Label>
              <Input
                type="time"
                value={cfg.startTime}
                onChange={(e) => update(idx, { startTime: e.target.value })}
                className="h-7 text-xs w-28"
                data-ocid={`period-config.start_input.${idx}`}
              />
            </div>

            {/* End time */}
            <div className="flex flex-col gap-1">
              <Label className="text-[10px]">End</Label>
              <Input
                type="time"
                value={cfg.endTime}
                onChange={(e) => update(idx, { endTime: e.target.value })}
                className="h-7 text-xs w-28"
                data-ocid={`period-config.end_input.${idx}`}
              />
            </div>

            {/* Duration preview */}
            {cfg.startTime && cfg.endTime && (
              <div className="flex flex-col gap-1">
                <Label className="text-[10px]">Duration</Label>
                <div className="h-7 flex items-center text-xs text-muted-foreground">
                  {(() => {
                    const [sh, sm] = cfg.startTime.split(":").map(Number);
                    const [eh, em] = cfg.endTime.split(":").map(Number);
                    const diff = eh * 60 + em - (sh * 60 + sm);
                    return diff > 0 ? `${diff}m` : "—";
                  })()}
                </div>
              </div>
            )}

            {/* Break toggle */}
            <div className="flex flex-col gap-1 items-center">
              <Label className="text-[10px]">Break?</Label>
              <Switch
                checked={cfg.isBreak}
                onCheckedChange={(v) => update(idx, { isBreak: v })}
                data-ocid={`period-config.break_switch.${idx}`}
              />
            </div>

            {/* Remove */}
            <button
              type="button"
              aria-label="Remove period"
              onClick={() => remove(idx)}
              className="mb-0.5 p-1 rounded hover:bg-destructive/20 text-muted-foreground hover:text-destructive"
              data-ocid={`period-config.delete_button.${idx}`}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Add buttons */}
      <div className="flex gap-2 pt-1">
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={addPeriod}
          data-ocid="period-config.add_period_button"
        >
          <Plus className="h-3.5 w-3.5 mr-1" /> Add Period
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={addBreak}
          data-ocid="period-config.add_break_button"
        >
          <Plus className="h-3.5 w-3.5 mr-1" /> Add Break
        </Button>
      </div>
    </div>
  );
}
