import { createActor } from "@/backend";
import type { EsslDevice } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Fingerprint, RefreshCw, Trash2, Wifi, WifiOff } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

const DEFAULT_IP = "192.168.1.150";
const DEFAULT_PORT = 9922;
const SYNC_INTERVAL_MS = 5000;

interface DeviceForm {
  name: string;
  ipAddress: string;
  port: string;
  deviceId: string;
}

const EMPTY_FORM: DeviceForm = {
  name: "",
  ipAddress: DEFAULT_IP,
  port: String(DEFAULT_PORT),
  deviceId: "",
};

export default function EsslDevicePage() {
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();
  const [form, setForm] = useState<DeviceForm>(EMPTY_FORM);
  const syncingRef = useRef<Set<string>>(new Set());

  // ─── Query: list devices ─────────────────────────────────────────────────
  const { data: devices = [], isLoading } = useQuery<EsslDevice[]>({
    queryKey: ["esslDevices"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getEsslDevices();
    },
    enabled: !!actor && !isFetching,
  });

  // ─── Mutation: add device ─────────────────────────────────────────────────
  const addMutation = useMutation({
    mutationFn: async (device: EsslDevice) => {
      if (!actor) throw new Error("Actor not ready");
      const res = await actor.addEsslDevice(device);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => {
      toast.success("Device added successfully");
      setForm(EMPTY_FORM);
      queryClient.invalidateQueries({ queryKey: ["esslDevices"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  // ─── Mutation: delete device ──────────────────────────────────────────────
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Actor not ready");
      const res = await actor.deleteEsslDevice(id);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => {
      toast.success("Device removed");
      queryClient.invalidateQueries({ queryKey: ["esslDevices"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  // ─── Mutation: sync device ────────────────────────────────────────────────
  const syncMutation = useMutation({
    mutationFn: async (deviceId: string) => {
      if (!actor) throw new Error("Actor not ready");
      const res = await actor.syncEsslAttendance(deviceId);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: (msg) => toast.success(msg ?? "Sync complete"),
    onError: (e: Error) => toast.error(`Sync failed: ${e.message}`),
  });

  // ─── Auto-sync every 5 seconds ────────────────────────────────────────────
  useEffect(() => {
    if (!actor || devices.length === 0) return;
    const interval = setInterval(async () => {
      const activeDevices = devices.filter((d) => d.isActive);
      for (const device of activeDevices) {
        if (syncingRef.current.has(device.id)) continue;
        syncingRef.current.add(device.id);
        try {
          await actor.syncEsslAttendance(device.id);
        } catch {
          // silent auto-sync errors
        } finally {
          syncingRef.current.delete(device.id);
        }
      }
    }, SYNC_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [actor, devices]);

  // ─── Form submit ──────────────────────────────────────────────────────────
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.ipAddress.trim() || !form.deviceId.trim()) {
      toast.error("Please fill all required fields");
      return;
    }
    const device: EsslDevice = {
      id: `essl_${Date.now()}`,
      name: form.name.trim(),
      ipAddress: form.ipAddress.trim(),
      port: BigInt(form.port || DEFAULT_PORT),
      deviceId: form.deviceId.trim(),
      isActive: true,
      createdAt: BigInt(Date.now()),
    };
    addMutation.mutate(device);
  }

  return (
    <div className="space-y-6 p-6" data-ocid="essl.page">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
          <Fingerprint className="size-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">ESSL Biometric</h1>
          <p className="text-sm text-muted-foreground">
            Connect and manage ESSL biometric devices. Auto-syncs attendance
            every 5 seconds.
          </p>
        </div>
      </div>

      {/* Add Device Form */}
      <Card data-ocid="essl.add_device_card">
        <CardHeader>
          <CardTitle className="text-base">Add New Device</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            <div className="space-y-1.5">
              <Label htmlFor="essl-name">Device Name *</Label>
              <Input
                id="essl-name"
                placeholder="e.g. Main Gate"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                data-ocid="essl.name_input"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="essl-ip">IP Address *</Label>
              <Input
                id="essl-ip"
                placeholder={DEFAULT_IP}
                value={form.ipAddress}
                onChange={(e) =>
                  setForm((f) => ({ ...f, ipAddress: e.target.value }))
                }
                data-ocid="essl.ip_input"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="essl-port">Port</Label>
              <Input
                id="essl-port"
                type="number"
                placeholder={String(DEFAULT_PORT)}
                value={form.port}
                onChange={(e) =>
                  setForm((f) => ({ ...f, port: e.target.value }))
                }
                data-ocid="essl.port_input"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="essl-deviceid">Device ID *</Label>
              <Input
                id="essl-deviceid"
                placeholder="e.g. 1"
                value={form.deviceId}
                onChange={(e) =>
                  setForm((f) => ({ ...f, deviceId: e.target.value }))
                }
                data-ocid="essl.deviceid_input"
                required
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-4 flex justify-end">
              <Button
                type="submit"
                disabled={addMutation.isPending || !actor}
                data-ocid="essl.add_button"
              >
                {addMutation.isPending ? "Adding…" : "Add Device"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Device List */}
      <Card data-ocid="essl.device_list">
        <CardHeader>
          <CardTitle className="text-base">
            Connected Devices
            {devices.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {devices.length}
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3" data-ocid="essl.loading_state">
              {[1, 2].map((i) => (
                <Skeleton key={i} className="h-16 w-full rounded-lg" />
              ))}
            </div>
          ) : devices.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-12 text-center"
              data-ocid="essl.empty_state"
            >
              <Fingerprint className="size-12 text-muted-foreground/40 mb-3" />
              <p className="font-medium text-muted-foreground">
                No devices added yet
              </p>
              <p className="text-sm text-muted-foreground/70 mt-1">
                Add an ESSL biometric device above to start syncing attendance.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {devices.map((device, idx) => (
                <DeviceRow
                  key={device.id}
                  device={device}
                  index={idx + 1}
                  isSyncing={
                    syncMutation.isPending &&
                    syncMutation.variables === device.id
                  }
                  isDeleting={
                    deleteMutation.isPending &&
                    deleteMutation.variables === device.id
                  }
                  onSync={() => syncMutation.mutate(device.id)}
                  onDelete={() => deleteMutation.mutate(device.id)}
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Device Row sub-component ─────────────────────────────────────────────────
interface DeviceRowProps {
  device: EsslDevice;
  index: number;
  isSyncing: boolean;
  isDeleting: boolean;
  onSync: () => void;
  onDelete: () => void;
}

function DeviceRow({
  device,
  index,
  isSyncing,
  isDeleting,
  onSync,
  onDelete,
}: DeviceRowProps) {
  return (
    <div
      className="flex items-center justify-between gap-4 py-3"
      data-ocid={`essl.device.item.${index}`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
          {device.isActive ? (
            <Wifi className="size-4 text-primary" />
          ) : (
            <WifiOff className="size-4 text-muted-foreground" />
          )}
        </div>
        <div className="min-w-0">
          <p className="font-medium text-sm text-foreground truncate">
            {device.name}
          </p>
          <p className="text-xs text-muted-foreground">
            {device.ipAddress}:{String(device.port)} &nbsp;&middot;&nbsp; ID:{" "}
            {device.deviceId}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {device.isActive ? (
          <Badge variant="default" className="text-xs">
            Active
          </Badge>
        ) : (
          <Badge variant="secondary" className="text-xs">
            Inactive
          </Badge>
        )}

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onSync}
          disabled={isSyncing}
          data-ocid={`essl.sync_button.${index}`}
        >
          <RefreshCw
            className={`size-3.5 mr-1.5 ${isSyncing ? "animate-spin" : ""}`}
          />
          {isSyncing ? "Syncing…" : "Sync Now"}
        </Button>

        <Button
          type="button"
          variant="destructive"
          size="sm"
          onClick={onDelete}
          disabled={isDeleting}
          data-ocid={`essl.delete_button.${index}`}
        >
          <Trash2 className="size-3.5" />
        </Button>
      </div>
    </div>
  );
}
