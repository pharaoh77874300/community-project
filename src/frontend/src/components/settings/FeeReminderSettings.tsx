import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import {
  useGetFeeReminderConfig,
  useGetFeeReminderLogs,
  useSaveFeeReminderConfig,
  useTriggerFeeReminders,
} from "@/hooks/useBackend";
import { Bell, CheckCircle2, Loader2, Send, Settings2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const BEFORE_OPTIONS = [
  { days: 7, label: "7 days before" },
  { days: 3, label: "3 days before" },
];

const AFTER_OPTIONS = [
  { days: 1, label: "1 day after" },
  { days: 3, label: "3 days after" },
];

export function FeeReminderSettings() {
  const { data: config, isLoading: configLoading } = useGetFeeReminderConfig();
  const saveConfig = useSaveFeeReminderConfig();
  const triggerReminders = useTriggerFeeReminders();
  const { data: logs } = useGetFeeReminderLogs(10);

  const [gatewayUrl, setGatewayUrl] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [messageTemplate, setMessageTemplate] = useState(
    "Dear {name}, your fee of ₹{amount} is due on {dueDate}. Please pay on time.",
  );
  const [enabled, setEnabled] = useState(false);
  const [daysBefore, setDaysBefore] = useState<number[]>([3, 7]);
  const [daysAfter, setDaysAfter] = useState<number[]>([1]);
  const [triggerResult, setTriggerResult] = useState<{
    sent: number;
    skipped: number;
  } | null>(null);

  // Populate from backend config
  useEffect(() => {
    if (!config) return;
    const cfg = config as {
      gatewayUrl?: string;
      apiKey?: string;
      messageTemplate?: string;
      enabled?: boolean;
      daysBefore?: Array<bigint | number>;
      daysAfter?: Array<bigint | number>;
    };
    if (cfg.gatewayUrl !== undefined) setGatewayUrl(cfg.gatewayUrl);
    if (cfg.apiKey !== undefined) setApiKey(cfg.apiKey);
    if (cfg.messageTemplate !== undefined)
      setMessageTemplate(cfg.messageTemplate);
    if (cfg.enabled !== undefined) setEnabled(cfg.enabled);
    if (Array.isArray(cfg.daysBefore))
      setDaysBefore(cfg.daysBefore.map(Number));
    if (Array.isArray(cfg.daysAfter)) setDaysAfter(cfg.daysAfter.map(Number));
  }, [config]);

  function toggleDaysBefore(day: number) {
    setDaysBefore((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day],
    );
  }

  function toggleDaysAfter(day: number) {
    setDaysAfter((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day],
    );
  }

  async function handleSave() {
    try {
      await saveConfig.mutateAsync({
        gatewayUrl,
        apiKey,
        messageTemplate,
        enabled,
        daysBeforeReminders: daysBefore.map(Number),
        daysAfterReminders: daysAfter.map(Number),
      });
      toast.success("Fee reminder settings saved");
    } catch {
      toast.error("Failed to save settings");
    }
  }

  async function handleTrigger() {
    try {
      const result = await triggerReminders.mutateAsync([]);
      const r = result as { sent?: bigint | number; skipped?: bigint | number };
      const sent = Number(r?.sent ?? 0);
      const skipped = Number(r?.skipped ?? 0);
      setTriggerResult({ sent, skipped });
      toast.success(`Sent: ${sent}, Skipped: ${skipped}`);
    } catch {
      toast.error("Failed to trigger reminders");
    }
  }

  if (configLoading) {
    return (
      <div
        className="flex items-center justify-center py-12"
        data-ocid="fee_reminder.loading_state"
      >
        <Loader2 className="h-5 w-5 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6" data-ocid="fee_reminder.panel">
      {/* Config card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Settings2 className="h-5 w-5 text-primary" />
            Fee Reminder Configuration
          </CardTitle>
          <CardDescription>
            Set up automatic WhatsApp/SMS reminders for fee due dates.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {/* Enabled toggle */}
          <div className="flex items-center justify-between rounded-lg border border-border p-3 bg-muted/20">
            <div>
              <p className="text-sm font-medium text-foreground">
                Enable Reminders
              </p>
              <p className="text-xs text-muted-foreground">
                Automatically send reminders on scheduled days
              </p>
            </div>
            <Switch
              checked={enabled}
              onCheckedChange={setEnabled}
              data-ocid="fee_reminder.enabled.switch"
            />
          </div>

          {/* Gateway URL */}
          <div className="space-y-1.5">
            <Label htmlFor="gateway-url">Gateway URL</Label>
            <Input
              id="gateway-url"
              value={gatewayUrl}
              onChange={(e) => setGatewayUrl(e.target.value)}
              placeholder="https://api.yourgateway.com/send"
              data-ocid="fee_reminder.gateway_url.input"
            />
          </div>

          {/* API Key */}
          <div className="space-y-1.5">
            <Label htmlFor="api-key">API Key</Label>
            <Input
              id="api-key"
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Your gateway API key"
              data-ocid="fee_reminder.api_key.input"
            />
          </div>

          {/* Message template */}
          <div className="space-y-1.5">
            <Label htmlFor="msg-template">Message Template</Label>
            <Textarea
              id="msg-template"
              value={messageTemplate}
              onChange={(e) => setMessageTemplate(e.target.value)}
              rows={3}
              placeholder="Dear {name}, your fee of ₹{amount} is due on {dueDate}."
              data-ocid="fee_reminder.message_template.textarea"
            />
            <p className="text-xs text-muted-foreground">
              Use{" "}
              <code className="bg-muted px-1 rounded text-xs">{"{name}"}</code>,{" "}
              <code className="bg-muted px-1 rounded text-xs">
                {"{amount}"}
              </code>
              ,{" "}
              <code className="bg-muted px-1 rounded text-xs">
                {"{dueDate}"}
              </code>{" "}
              as placeholders.
            </p>
          </div>

          {/* Days before */}
          <div className="space-y-2">
            <Label className="text-sm">Send reminder before due date</Label>
            <div className="flex items-center gap-4">
              {BEFORE_OPTIONS.map(({ days, label }) => (
                <div key={days} className="flex items-center gap-2">
                  <Checkbox
                    id={`before-${days}`}
                    checked={daysBefore.includes(days)}
                    onCheckedChange={() => toggleDaysBefore(days)}
                    data-ocid={`fee_reminder.before_${days}_days.checkbox`}
                  />
                  <Label
                    htmlFor={`before-${days}`}
                    className="text-sm font-normal cursor-pointer"
                  >
                    {label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Days after */}
          <div className="space-y-2">
            <Label className="text-sm">
              Send reminder after due date passes
            </Label>
            <div className="flex items-center gap-4">
              {AFTER_OPTIONS.map(({ days, label }) => (
                <div key={days} className="flex items-center gap-2">
                  <Checkbox
                    id={`after-${days}`}
                    checked={daysAfter.includes(days)}
                    onCheckedChange={() => toggleDaysAfter(days)}
                    data-ocid={`fee_reminder.after_${days}_days.checkbox`}
                  />
                  <Label
                    htmlFor={`after-${days}`}
                    className="text-sm font-normal cursor-pointer"
                  >
                    {label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2">
            <Button
              onClick={handleSave}
              disabled={saveConfig.isPending}
              data-ocid="fee_reminder.save_button"
            >
              {saveConfig.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-1.5 animate-spin" />
                  Saving…
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4 mr-1.5" />
                  Save Settings
                </>
              )}
            </Button>
            <Button
              variant="outline"
              onClick={handleTrigger}
              disabled={triggerReminders.isPending}
              data-ocid="fee_reminder.trigger_button"
            >
              {triggerReminders.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-1.5 animate-spin" />
                  Sending…
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-1.5" />
                  Send Reminders Now
                </>
              )}
            </Button>
          </div>

          {triggerResult && (
            <div
              className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm"
              data-ocid="fee_reminder.trigger.success_state"
            >
              <p className="font-semibold text-emerald-700">
                Reminders dispatched
              </p>
              <p className="text-emerald-600">
                Sent: {triggerResult.sent} · Skipped: {triggerResult.skipped}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Logs table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Bell className="h-5 w-5 text-primary" />
            Recent Reminder Logs
          </CardTitle>
          <CardDescription>Last 10 reminder messages sent</CardDescription>
        </CardHeader>
        <CardContent>
          {!logs || (logs as unknown[]).length === 0 ? (
            <div
              className="rounded-lg border-2 border-dashed border-border py-10 text-center"
              data-ocid="fee_reminder.logs.empty_state"
            >
              <Bell className="h-7 w-7 mx-auto mb-2 text-muted-foreground/30" />
              <p className="text-sm text-muted-foreground">
                No reminders sent yet
              </p>
            </div>
          ) : (
            <div className="rounded-lg border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/40">
                    <TableHead className="text-xs">Student</TableHead>
                    <TableHead className="text-xs">Phone</TableHead>
                    <TableHead className="text-xs">Due Date</TableHead>
                    <TableHead className="text-xs">Type</TableHead>
                    <TableHead className="text-xs">Sent At</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(
                    logs as Array<{
                      studentName?: string;
                      phone?: string;
                      dueDate?: string;
                      type?: string;
                      sentAt?: bigint | number;
                    }>
                  ).map((log, i) => (
                    <TableRow
                      key={String((log as { id?: string | number }).id ?? i)}
                      className="table-row-alt text-xs"
                      data-ocid={`fee_reminder.log.item.${i + 1}`}
                    >
                      <TableCell className="font-medium">
                        {log.studentName ?? "—"}
                      </TableCell>
                      <TableCell>{log.phone ?? "—"}</TableCell>
                      <TableCell>{log.dueDate ?? "—"}</TableCell>
                      <TableCell>
                        <span className="px-1.5 py-0.5 rounded bg-muted text-muted-foreground text-[11px]">
                          {log.type ?? "—"}
                        </span>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {log.sentAt
                          ? new Date(
                              Number(log.sentAt) / 1_000_000,
                            ).toLocaleString("en-IN")
                          : "—"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
