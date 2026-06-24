import { am as useActor, f as useQueryClient, r as reactExports, aw as useQuery, ax as useMutation, j as jsxRuntimeExports, ap as Fingerprint, L as Label, I as Input, B as Button, A as Badge, S as Skeleton, P as ue, az as Wifi, aA as WifiOff, aD as createActor } from "./index-DqslTFsJ.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-Dtjcerkp.js";
import { R as RefreshCw } from "./refresh-cw-BAGsGYws.js";
import { T as Trash2 } from "./trash-2-dz30e0qh.js";
const DEFAULT_IP = "192.168.1.150";
const DEFAULT_PORT = 9922;
const SYNC_INTERVAL_MS = 5e3;
const EMPTY_FORM = {
  name: "",
  ipAddress: DEFAULT_IP,
  port: String(DEFAULT_PORT),
  deviceId: ""
};
function EsslDevicePage() {
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const syncingRef = reactExports.useRef(/* @__PURE__ */ new Set());
  const { data: devices = [], isLoading } = useQuery({
    queryKey: ["esslDevices"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getEsslDevices();
    },
    enabled: !!actor && !isFetching
  });
  const addMutation = useMutation({
    mutationFn: async (device) => {
      if (!actor) throw new Error("Actor not ready");
      const res = await actor.addEsslDevice(device);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => {
      ue.success("Device added successfully");
      setForm(EMPTY_FORM);
      queryClient.invalidateQueries({ queryKey: ["esslDevices"] });
    },
    onError: (e) => ue.error(e.message)
  });
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      const res = await actor.deleteEsslDevice(id);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => {
      ue.success("Device removed");
      queryClient.invalidateQueries({ queryKey: ["esslDevices"] });
    },
    onError: (e) => ue.error(e.message)
  });
  const syncMutation = useMutation({
    mutationFn: async (deviceId) => {
      if (!actor) throw new Error("Actor not ready");
      const res = await actor.syncEsslAttendance(deviceId);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: (msg) => ue.success(msg ?? "Sync complete"),
    onError: (e) => ue.error(`Sync failed: ${e.message}`)
  });
  reactExports.useEffect(() => {
    if (!actor || devices.length === 0) return;
    const interval = setInterval(async () => {
      const activeDevices = devices.filter((d) => d.isActive);
      for (const device of activeDevices) {
        if (syncingRef.current.has(device.id)) continue;
        syncingRef.current.add(device.id);
        try {
          await actor.syncEsslAttendance(device.id);
        } catch {
        } finally {
          syncingRef.current.delete(device.id);
        }
      }
    }, SYNC_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [actor, devices]);
  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.ipAddress.trim() || !form.deviceId.trim()) {
      ue.error("Please fill all required fields");
      return;
    }
    const device = {
      id: `essl_${Date.now()}`,
      name: form.name.trim(),
      ipAddress: form.ipAddress.trim(),
      port: BigInt(form.port || DEFAULT_PORT),
      deviceId: form.deviceId.trim(),
      isActive: true,
      createdAt: BigInt(Date.now())
    };
    addMutation.mutate(device);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 p-6", "data-ocid": "essl.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex size-10 items-center justify-center rounded-lg bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Fingerprint, { className: "size-6 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground", children: "ESSL Biometric" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Connect and manage ESSL biometric devices. Auto-syncs attendance every 5 seconds." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "essl.add_device_card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: "Add New Device" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "form",
        {
          onSubmit: handleSubmit,
          className: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "essl-name", children: "Device Name *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "essl-name",
                  placeholder: "e.g. Main Gate",
                  value: form.name,
                  onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
                  "data-ocid": "essl.name_input",
                  required: true
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "essl-ip", children: "IP Address *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "essl-ip",
                  placeholder: DEFAULT_IP,
                  value: form.ipAddress,
                  onChange: (e) => setForm((f) => ({ ...f, ipAddress: e.target.value })),
                  "data-ocid": "essl.ip_input",
                  required: true
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "essl-port", children: "Port" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "essl-port",
                  type: "number",
                  placeholder: String(DEFAULT_PORT),
                  value: form.port,
                  onChange: (e) => setForm((f) => ({ ...f, port: e.target.value })),
                  "data-ocid": "essl.port_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "essl-deviceid", children: "Device ID *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "essl-deviceid",
                  placeholder: "e.g. 1",
                  value: form.deviceId,
                  onChange: (e) => setForm((f) => ({ ...f, deviceId: e.target.value })),
                  "data-ocid": "essl.deviceid_input",
                  required: true
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:col-span-2 lg:col-span-4 flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: addMutation.isPending || !actor,
                "data-ocid": "essl.add_button",
                children: addMutation.isPending ? "Adding…" : "Add Device"
              }
            ) })
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "essl.device_list", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base", children: [
        "Connected Devices",
        devices.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "ml-2", children: devices.length })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "essl.loading_state", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-lg" }, i)) }) : devices.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center py-12 text-center",
          "data-ocid": "essl.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Fingerprint, { className: "size-12 text-muted-foreground/40 mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-muted-foreground", children: "No devices added yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground/70 mt-1", children: "Add an ESSL biometric device above to start syncing attendance." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: devices.map((device, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        DeviceRow,
        {
          device,
          index: idx + 1,
          isSyncing: syncMutation.isPending && syncMutation.variables === device.id,
          isDeleting: deleteMutation.isPending && deleteMutation.variables === device.id,
          onSync: () => syncMutation.mutate(device.id),
          onDelete: () => deleteMutation.mutate(device.id)
        },
        device.id
      )) }) })
    ] })
  ] });
}
function DeviceRow({
  device,
  index,
  isSyncing,
  isDeleting,
  onSync,
  onDelete
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center justify-between gap-4 py-3",
      "data-ocid": `essl.device.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted", children: device.isActive ? /* @__PURE__ */ jsxRuntimeExports.jsx(Wifi, { className: "size-4 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(WifiOff, { className: "size-4 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground truncate", children: device.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              device.ipAddress,
              ":",
              String(device.port),
              "  ·  ID:",
              " ",
              device.deviceId
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
          device.isActive ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "default", className: "text-xs", children: "Active" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: "Inactive" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: onSync,
              disabled: isSyncing,
              "data-ocid": `essl.sync_button.${index}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  RefreshCw,
                  {
                    className: `size-3.5 mr-1.5 ${isSyncing ? "animate-spin" : ""}`
                  }
                ),
                isSyncing ? "Syncing…" : "Sync Now"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "destructive",
              size: "sm",
              onClick: onDelete,
              disabled: isDeleting,
              "data-ocid": `essl.delete_button.${index}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "size-3.5" })
            }
          )
        ] })
      ]
    }
  );
}
export {
  EsslDevicePage as default
};
