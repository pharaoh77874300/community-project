import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useAddPickupPoint,
  useAddRoute,
  useDeletePickupPoint,
  useDeleteRoute,
  useGetBusLocations,
  usePickupPointsByRoute,
  useRoutes,
  useStudentsWithPickupPointsByRoute,
  useUpdateBusLocation,
  useUpdatePickupPoint,
  useUpdateRoute,
} from "@/hooks/useBackend";
import { formatCurrency } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import { type BusLocation, CLASS_LABELS } from "@/types";
import type { PickupPoint, TransportRoute } from "@/types";
import {
  AlertCircle,
  Bus,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  Info,
  Key,
  MapPin,
  Navigation,
  Pencil,
  Phone,
  Plus,
  RefreshCw,
  Settings2,
  Smartphone,
  Trash2,
  Users,
  Wifi,
  WifiOff,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ─── Google Maps API key stored in localStorage ───────────────────────────────
const GMAPS_KEY_LS = "shubh_gmaps_api_key";

function getStoredMapsKey(): string {
  return localStorage.getItem(GMAPS_KEY_LS) ?? "";
}

// ─── Google Maps type shim (avoid @types/google.maps dependency) ───────────────
/* eslint-disable @typescript-eslint/no-explicit-any */
const gmapsLib = (): any => (window as any).google?.maps;

// ─── Google Maps loader ───────────────────────────────────────────────────────
let gmapsLoaded = false;
let gmapsLoading = false;
const gmapsCallbacks: Array<() => void> = [];

function loadGoogleMapsScript(apiKey: string, onLoad: () => void): void {
  if (gmapsLoaded) {
    onLoad();
    return;
  }
  gmapsCallbacks.push(onLoad);
  if (gmapsLoading) return;
  gmapsLoading = true;
  const script = document.createElement("script");
  script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=__shubh_gmaps_ready`;
  script.async = true;
  script.defer = true;
  (window as unknown as Record<string, unknown>).__shubh_gmaps_ready = () => {
    gmapsLoaded = true;
    gmapsLoading = false;
    for (const cb of gmapsCallbacks) cb();
    gmapsCallbacks.length = 0;
  };
  document.head.appendChild(script);
}

// ─── Google Maps Live View ────────────────────────────────────────────────────
interface BusMapProps {
  apiKey: string;
  buses: BusLocation[];
}

function GoogleBusMap({ apiKey, buses }: BusMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<Map<string, any>>(new Map());
  const [ready, setReady] = useState(gmapsLoaded);

  useEffect(() => {
    if (!apiKey) return;
    loadGoogleMapsScript(apiKey, () => setReady(true));
  }, [apiKey]);

  // Initialise map
  useEffect(() => {
    if (!ready || !mapRef.current || mapInstanceRef.current) return;
    const gm = gmapsLib();
    if (!gm) return;
    mapInstanceRef.current = new gm.Map(mapRef.current, {
      center: { lat: 26.8467, lng: 80.9462 },
      zoom: 12,
      mapTypeControl: false,
      streetViewControl: false,
    });
  }, [ready]);

  // Update markers whenever bus data changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const gm = gmapsLib();
    if (!map || !ready || !gm) return;

    const active = buses.filter((b) => b.isActive);
    const seenIds = new Set<string>();

    for (const bus of active) {
      seenIds.add(bus.busId);
      const pos = { lat: bus.latitude, lng: bus.longitude };
      const existing = markersRef.current.get(bus.busId);
      if (existing) {
        existing.setPosition(pos);
      } else {
        const marker = new gm.Marker({
          position: pos,
          map,
          title: bus.busId,
          icon: {
            path: gm.SymbolPath.FORWARD_CLOSED_ARROW,
            scale: 5,
            fillColor: "#2563eb",
            fillOpacity: 1,
            strokeColor: "#1e40af",
            strokeWeight: 1,
          },
        });
        const infoWindow = new gm.InfoWindow({
          content: `<div style="font-family:sans-serif;font-size:13px;min-width:160px">
            <strong>${bus.busId}</strong><br/>
            Route: ${bus.routeName}<br/>
            Driver: ${bus.driverName}<br/>
            Lat: ${bus.latitude.toFixed(5)}, Lng: ${bus.longitude.toFixed(5)}
          </div>`,
        });
        marker.addListener("click", () => infoWindow.open(map, marker));
        markersRef.current.set(bus.busId, marker);
      }
    }

    // Remove markers for buses that are no longer active
    for (const [id, marker] of markersRef.current) {
      if (!seenIds.has(id)) {
        marker.setMap(null);
        markersRef.current.delete(id);
      }
    }

    // Pan to first bus
    if (active.length > 0) {
      map.panTo({ lat: active[0].latitude, lng: active[0].longitude });
    }
  }, [buses, ready]);

  if (!ready) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-muted/30">
        <div className="text-center space-y-2">
          <div className="h-8 w-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-muted-foreground">Loading Google Maps…</p>
        </div>
      </div>
    );
  }

  return <div ref={mapRef} className="w-full h-full" />;
}

// ─── Route Students Panel (shown on double-click) ─────────────────────────────
function RouteStudentsPanel({
  route,
  sessionId,
  onClose,
}: {
  route: TransportRoute;
  sessionId: string;
  onClose: () => void;
}) {
  const { data: items = [], isLoading } = useStudentsWithPickupPointsByRoute(
    route.id,
    sessionId,
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
      data-ocid="transport.route_students.dialog"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
      role="presentation"
    >
      <div className="relative w-full max-w-5xl mx-4 bg-card rounded-xl border border-border shadow-2xl flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border shrink-0">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <Bus size={18} className="text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-display font-bold text-foreground">
                {route.name}
              </h2>
              <div className="flex items-center gap-3 text-sm text-muted-foreground mt-0.5">
                <span className="flex items-center gap-1">
                  <Bus size={12} /> {route.busNumber}
                </span>
                <span className="flex items-center gap-1">
                  <Users size={12} /> {route.driverName}
                </span>
                {route.driverMobile && (
                  <a
                    href={`tel:${route.driverMobile}`}
                    className="flex items-center gap-1 text-primary hover:underline"
                  >
                    <Phone size={12} /> {route.driverMobile}
                  </a>
                )}
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="size-8 shrink-0"
            data-ocid="transport.route_students.close_button"
          >
            <X size={16} />
          </Button>
        </div>

        <div className="px-6 py-3 border-b border-border bg-muted/20 flex items-center gap-2 shrink-0">
          <Users size={14} className="text-muted-foreground" />
          {isLoading ? (
            <Skeleton className="h-4 w-32" />
          ) : (
            <span className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">
                {items.length}
              </span>{" "}
              student{items.length !== 1 ? "s" : ""} assigned to this route
            </span>
          )}
          <Badge variant="secondary" className="ml-auto text-xs">
            Session: {sessionId}
          </Badge>
        </div>

        <div className="flex-1 overflow-auto">
          {isLoading ? (
            <div className="p-6 space-y-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-12 w-full rounded-md" />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-16 text-center px-6"
              data-ocid="transport.route_students.empty_state"
            >
              <div className="size-16 rounded-full bg-muted/50 flex items-center justify-center mb-4">
                <Users size={28} className="text-muted-foreground" />
              </div>
              <p className="font-semibold text-foreground mb-1">
                No students assigned
              </p>
              <p className="text-sm text-muted-foreground">
                No students have been assigned to this route for session{" "}
                {sessionId}.
              </p>
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40 sticky top-0">
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                    #
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                    Student Name
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                    Adm. No
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                    Class
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                    Section
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                    Pickup Point
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                    Timing
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                    Monthly Fee (&#8377;)
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                    Parent Mobile
                  </th>
                </tr>
              </thead>
              <tbody>
                {items.map(({ student: s, pickupPoint: pp }, i) => (
                  <tr
                    key={s.id}
                    className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                    data-ocid={`transport.route_students.item.${i + 1}`}
                  >
                    <td className="px-4 py-3 text-muted-foreground text-xs">
                      {i + 1}
                    </td>
                    <td className="px-4 py-3 font-medium text-foreground">
                      {s.fullName}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {s.admNo}
                    </td>
                    <td className="px-4 py-3 text-foreground">
                      {CLASS_LABELS[s.classLevel] ?? s.classLevel}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {s.sectionId || "\u2014"}
                    </td>
                    <td className="px-4 py-3">
                      {pp ? (
                        <span className="flex items-center gap-1.5 font-medium text-foreground">
                          <MapPin size={12} className="text-accent shrink-0" />
                          {pp.name}
                        </span>
                      ) : (
                        <span className="text-muted-foreground text-xs italic">
                          No pickup point
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs">
                      {pp?.timing || "\u2014"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {pp ? (
                        <span className="font-semibold text-foreground">
                          {formatCurrency(pp.monthlyFare)}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">\u2014</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {s.fatherMobile ? (
                        <a
                          href={`tel:${s.fatherMobile}`}
                          className="flex items-center gap-1 text-primary hover:underline text-xs"
                          data-ocid={`transport.route_students.call.${i + 1}`}
                        >
                          <Phone size={11} />
                          {s.fatherMobile}
                        </a>
                      ) : (
                        <span className="text-muted-foreground">\u2014</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="px-6 py-4 border-t border-border bg-muted/10 flex items-center justify-between shrink-0">
          <p className="text-xs text-muted-foreground">
            Monthly fee is based on each student&apos;s assigned pickup point.
          </p>
          <Button
            variant="outline"
            onClick={onClose}
            data-ocid="transport.route_students.cancel_button"
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Routes & Buses Tab ───────────────────────────────────────────────────────
function RoutesTab({
  routes,
  onRouteDoubleClick,
}: {
  routes: TransportRoute[];
  onRouteDoubleClick: (r: TransportRoute) => void;
}) {
  const addRoute = useAddRoute();
  const updateRoute = useUpdateRoute();
  const deleteRoute = useDeleteRoute();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<TransportRoute | null>(null);
  const [form, setForm] = useState({
    name: "",
    busNumber: "",
    driverName: "",
    driverMobile: "",
  });

  function openAdd() {
    setForm({ name: "", busNumber: "", driverName: "", driverMobile: "" });
    setEditing(null);
    setOpen(true);
  }
  function openEdit(r: TransportRoute) {
    setForm({
      name: r.name,
      busNumber: r.busNumber,
      driverName: r.driverName,
      driverMobile: r.driverMobile,
    });
    setEditing(r);
    setOpen(true);
  }
  function save() {
    if (!form.name) return;
    if (editing) {
      updateRoute.mutate(
        {
          id: editing.id,
          name: form.name,
          busNumber: form.busNumber,
          driverName: form.driverName,
          driverMobile: form.driverMobile,
        },
        {
          onSuccess: () => {
            toast.success("Route updated successfully");
            setOpen(false);
          },
          onError: (e) => toast.error((e as Error).message),
        },
      );
    } else {
      addRoute.mutate(
        {
          name: form.name,
          busNumber: form.busNumber,
          driverName: form.driverName,
          driverMobile: form.driverMobile,
        },
        {
          onSuccess: () => {
            toast.success("Route added successfully");
            setOpen(false);
          },
          onError: (e) => toast.error((e as Error).message),
        },
      );
    }
  }
  function remove(id: string) {
    deleteRoute.mutate(id, {
      onSuccess: () => toast.success("Route deleted"),
      onError: (e) => toast.error((e as Error).message),
    });
  }

  const isSaving = addRoute.isPending || updateRoute.isPending;

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {routes.length} route{routes.length !== 1 ? "s" : ""} configured
        </p>
        <Button
          size="sm"
          onClick={openAdd}
          data-ocid="transport.routes.add_button"
        >
          <Plus size={14} className="mr-1.5" /> Add Route
        </Button>
      </div>

      <div className="rounded-lg border border-border overflow-hidden bg-card">
        <div className="flex items-center gap-2 px-4 py-2 bg-muted/20 border-b border-border text-xs text-muted-foreground">
          <Users size={12} />
          Double-click any route row to view assigned students with pickup
          points
        </div>
        {routes.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 text-center px-6"
            data-ocid="transport.routes.empty_state"
          >
            <div className="size-16 rounded-full bg-muted/50 flex items-center justify-center mb-4">
              <Bus size={28} className="text-muted-foreground" />
            </div>
            <p className="font-semibold text-foreground mb-1">No routes yet</p>
            <p className="text-sm text-muted-foreground mb-4">
              Add your first route to start assigning students and pickup
              points.
            </p>
            <Button size="sm" onClick={openAdd}>
              <Plus size={14} className="mr-1.5" /> Add First Route
            </Button>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Route Name
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Bus No
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Driver
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Mobile
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Status
                </th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {routes.map((r, i) => (
                <tr
                  key={r.id}
                  className="border-b border-border last:border-0 table-row-alt hover:bg-muted/20 transition-colors cursor-pointer select-none"
                  data-ocid={`transport.routes.item.${i + 1}`}
                  onDoubleClick={() => onRouteDoubleClick(r)}
                >
                  <td className="px-4 py-3 font-medium text-foreground">
                    <div className="flex items-center gap-2">
                      <Bus size={14} className="text-primary shrink-0" />
                      {r.name}
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-foreground">
                    {r.busNumber}
                  </td>
                  <td className="px-4 py-3 text-foreground">{r.driverName}</td>
                  <td className="px-4 py-3">
                    <a
                      href={`tel:${r.driverMobile}`}
                      className="flex items-center gap-1 text-primary hover:underline"
                      data-ocid={`transport.routes.call.${i + 1}`}
                    >
                      <Phone size={12} />
                      {r.driverMobile}
                    </a>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={r.isActive ? "default" : "secondary"}>
                      {r.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8"
                        onClick={() => openEdit(r)}
                        data-ocid={`transport.routes.edit_button.${i + 1}`}
                      >
                        <Pencil size={13} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 text-destructive hover:text-destructive"
                        onClick={() => remove(r.id)}
                        disabled={deleteRoute.isPending}
                        data-ocid={`transport.routes.delete_button.${i + 1}`}
                      >
                        <Trash2 size={13} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent data-ocid="transport.routes.dialog">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Route" : "Add Route"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5 col-span-2">
                <Label>Route Name</Label>
                <Input
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  placeholder="e.g. City Center Route"
                  data-ocid="transport.routes.name.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Bus Number</Label>
                <Input
                  value={form.busNumber}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, busNumber: e.target.value }))
                  }
                  placeholder="UP32-AB-1234"
                  data-ocid="transport.routes.bus_no.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Driver Name</Label>
                <Input
                  value={form.driverName}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, driverName: e.target.value }))
                  }
                  placeholder="Driver full name"
                  data-ocid="transport.routes.driver.input"
                />
              </div>
              <div className="space-y-1.5 col-span-2">
                <Label>Driver Mobile</Label>
                <Input
                  value={form.driverMobile}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, driverMobile: e.target.value }))
                  }
                  placeholder="10-digit mobile"
                  data-ocid="transport.routes.mobile.input"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              data-ocid="transport.routes.cancel_button"
              type="button"
            >
              Cancel
            </Button>
            <Button
              onClick={save}
              disabled={isSaving}
              data-ocid="transport.routes.submit_button"
              type="button"
            >
              {isSaving
                ? "Saving\u2026"
                : editing
                  ? "Save Changes"
                  : "Add Route"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ─── Pickup Points Tab ────────────────────────────────────────────────────────
function PickupPointsTab({ routes }: { routes: TransportRoute[] }) {
  const [routeFilter, setRouteFilter] = useState(routes[0]?.id ?? "");
  const effectiveRouteId = routeFilter || (routes[0]?.id ?? "");
  const { data: allPoints = [], isLoading: loadingPoints } =
    usePickupPointsByRoute(effectiveRouteId);
  const addPoint = useAddPickupPoint();
  const updatePoint = useUpdatePickupPoint();
  const deletePoint = useDeletePickupPoint();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<PickupPoint | null>(null);
  const [form, setForm] = useState({
    routeId: "",
    name: "",
    timing: "07:30",
    monthlyFare: "",
    order: "1",
  });

  const filtered = allPoints.filter((p) =>
    routeFilter ? p.routeId === routeFilter : true,
  );
  const getRouteName = (id: string) =>
    routes.find((r) => r.id === id)?.name ?? "\u2014";

  function openAdd() {
    const defaultRoute = routeFilter || (routes[0]?.id ?? "");
    setForm({
      routeId: defaultRoute,
      name: "",
      timing: "07:30",
      monthlyFare: "",
      order: String(
        allPoints.filter((p) => p.routeId === defaultRoute).length + 1,
      ),
    });
    setEditing(null);
    setOpen(true);
  }
  function openEdit(p: PickupPoint) {
    setForm({
      routeId: p.routeId,
      name: p.name,
      timing: p.timing ?? "07:30",
      monthlyFare: String(p.monthlyFare),
      order: String(p.order ?? 1),
    });
    setEditing(p);
    setOpen(true);
  }
  function save() {
    if (!form.name || !form.routeId) return;
    const fare = Number(form.monthlyFare) || 0;
    const order = Number(form.order) || 1;
    if (editing) {
      updatePoint.mutate(
        {
          id: editing.id,
          routeId: form.routeId,
          name: form.name,
          timing: form.timing,
          monthlyFare: fare,
          order,
        },
        {
          onSuccess: () => {
            toast.success("Pickup point updated");
            setOpen(false);
          },
          onError: (e) => toast.error((e as Error).message),
        },
      );
    } else {
      addPoint.mutate(
        {
          routeId: form.routeId,
          name: form.name,
          timing: form.timing,
          monthlyFare: fare,
          order,
        },
        {
          onSuccess: () => {
            toast.success("Pickup point added");
            setOpen(false);
          },
          onError: (e) => toast.error((e as Error).message),
        },
      );
    }
  }

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center gap-3 justify-between">
        <Select
          value={effectiveRouteId}
          onValueChange={(v) => setRouteFilter(v)}
        >
          <SelectTrigger
            className="w-56"
            data-ocid="transport.points.route_filter"
          >
            <SelectValue placeholder="Select Route" />
          </SelectTrigger>
          <SelectContent>
            {routes.map((r) => (
              <SelectItem key={r.id} value={r.id}>
                {r.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          size="sm"
          onClick={openAdd}
          data-ocid="transport.points.add_button"
        >
          <Plus size={14} className="mr-1.5" /> Add Pickup Point
        </Button>
      </div>

      <div className="rounded-lg border border-border overflow-hidden bg-card">
        {loadingPoints ? (
          <div className="p-6 space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-12 w-full rounded" />
            ))}
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="text-center px-3 py-3 font-semibold text-muted-foreground w-10">
                  #
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Point Name
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Route
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Timing
                </th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                  Monthly Fare
                </th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-10 text-center text-muted-foreground text-sm"
                    data-ocid="transport.points.empty_state"
                  >
                    No pickup points for this route. Click &ldquo;Add Pickup
                    Point&rdquo; to create one.
                  </td>
                </tr>
              )}
              {filtered.map((p, i) => (
                <tr
                  key={p.id}
                  className="border-b border-border last:border-0 table-row-alt hover:bg-muted/20 transition-colors"
                  data-ocid={`transport.points.item.${i + 1}`}
                >
                  <td className="px-3 py-3 text-center text-muted-foreground text-xs font-mono">
                    {p.order}
                  </td>
                  <td className="px-4 py-3 font-medium text-foreground">
                    <div className="flex items-center gap-2">
                      <MapPin size={13} className="text-accent" />
                      {p.name}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">
                    {getRouteName(p.routeId)}
                  </td>
                  <td className="px-4 py-3 text-foreground">
                    {p.timing || "\u2014"}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-foreground">
                    {formatCurrency(p.monthlyFare)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8"
                        onClick={() => openEdit(p)}
                        data-ocid={`transport.points.edit_button.${i + 1}`}
                      >
                        <Pencil size={13} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 text-destructive hover:text-destructive"
                        onClick={() =>
                          deletePoint.mutate(
                            { id: p.id, routeId: p.routeId },
                            {
                              onSuccess: () =>
                                toast.success("Pickup point deleted"),
                              onError: (e) => toast.error((e as Error).message),
                            },
                          )
                        }
                        data-ocid={`transport.points.delete_button.${i + 1}`}
                      >
                        <Trash2 size={13} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent data-ocid="transport.points.dialog">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit Pickup Point" : "Add Pickup Point"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label>Route</Label>
              <Select
                value={form.routeId}
                onValueChange={(v) => setForm((f) => ({ ...f, routeId: v }))}
              >
                <SelectTrigger data-ocid="transport.points.route.select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {routes.map((r) => (
                    <SelectItem key={r.id} value={r.id}>
                      {r.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Point Name</Label>
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                placeholder="e.g. Civil Lines"
                data-ocid="transport.points.name.input"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Pickup Timing</Label>
                <Input
                  type="time"
                  value={form.timing}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, timing: e.target.value }))
                  }
                  data-ocid="transport.points.timing.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Order / Sequence</Label>
                <Input
                  type="number"
                  min="1"
                  value={form.order}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, order: e.target.value }))
                  }
                  placeholder="1"
                  data-ocid="transport.points.order.input"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Monthly Fare (&#8377;)</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm select-none">
                  &#8377;
                </span>
                <Input
                  className="pl-7"
                  type="number"
                  min="0"
                  step="50"
                  value={form.monthlyFare}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, monthlyFare: e.target.value }))
                  }
                  placeholder="1200"
                  data-ocid="transport.points.fare.input"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              data-ocid="transport.points.cancel_button"
              type="button"
            >
              Cancel
            </Button>
            <Button
              onClick={save}
              disabled={addPoint.isPending || updatePoint.isPending}
              data-ocid="transport.points.submit_button"
              type="button"
            >
              {addPoint.isPending || updatePoint.isPending
                ? "Saving\u2026"
                : editing
                  ? "Save Changes"
                  : "Add Point"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ─── GPS Live Tracking Tab ─────────────────────────────────────────────────────
function LiveTrackingTab({ routes }: { routes: TransportRoute[] }) {
  const {
    data: busLocations = [],
    dataUpdatedAt,
    refetch,
  } = useGetBusLocations();
  const updateLocation = useUpdateBusLocation();
  const [guideOpen, setGuideOpen] = useState(false);
  const [form, setForm] = useState({
    busId: "",
    routeId: routes[0]?.id ?? "",
    lat: "",
    lng: "",
  });
  const [lastRefreshed, setLastRefreshed] = useState<string>(() =>
    new Date().toLocaleTimeString(),
  );

  // Google Maps API key from localStorage
  const [mapsApiKey] = useState<string>(getStoredMapsKey);
  const [useGoogleMaps, setUseGoogleMaps] = useState(!!mapsApiKey);

  // Auto-refresh every 10 seconds
  useEffect(() => {
    const id = setInterval(() => {
      refetch();
      setLastRefreshed(new Date().toLocaleTimeString());
    }, 10_000);
    return () => clearInterval(id);
  }, [refetch]);

  function fmtNano(ns: bigint): string {
    if (!ns) return "\u2014";
    const ms = Number(ns) / 1_000_000;
    const d = new Date(ms);
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    const hh = String(d.getHours()).padStart(2, "0");
    const min = String(d.getMinutes()).padStart(2, "0");
    return `${dd}/${mm}/${yyyy} ${hh}:${min}`;
  }

  const prevUpdatedAt = dataUpdatedAt;
  if (prevUpdatedAt) {
    const ts = new Date(prevUpdatedAt).toLocaleTimeString();
    if (ts !== lastRefreshed) setLastRefreshed(ts);
  }

  // OSM fallback URL
  function getOSMUrl(): string {
    const activeBuses = busLocations.filter((b) => b.isActive);
    const lats = activeBuses.map((b) => b.latitude);
    const lngs = activeBuses.map((b) => b.longitude);
    if (lats.length === 0) {
      return "https://www.openstreetmap.org/export/embed.html?bbox=80.8%2C26.7%2C81.1%2C26.9&layer=mapnik";
    }
    const minLat = Math.min(...lats) - 0.02;
    const maxLat = Math.max(...lats) + 0.02;
    const minLng = Math.min(...lngs) - 0.02;
    const maxLng = Math.max(...lngs) + 0.02;
    return `https://www.openstreetmap.org/export/embed.html?bbox=${minLng}%2C${minLat}%2C${maxLng}%2C${maxLat}&layer=mapnik`;
  }

  function handleManualUpdate() {
    const lat = Number(form.lat);
    const lng = Number(form.lng);
    if (!form.busId.trim()) {
      toast.error("Please enter a Bus ID");
      return;
    }
    if (!form.routeId) {
      toast.error("Please select a route");
      return;
    }
    if (Number.isNaN(lat) || lat === 0) {
      toast.error("Enter a valid latitude (e.g. 26.8467)");
      return;
    }
    if (Number.isNaN(lng) || lng === 0) {
      toast.error("Enter a valid longitude (e.g. 80.9462)");
      return;
    }
    updateLocation.mutate(
      {
        busId: form.busId.trim(),
        routeId: form.routeId,
        latitude: lat,
        longitude: lng,
      },
      {
        onSuccess: () => {
          toast.success("Bus location updated successfully");
          setForm((f) => ({ ...f, busId: "", lat: "", lng: "" }));
          refetch();
          setLastRefreshed(new Date().toLocaleTimeString());
        },
        onError: (e) =>
          toast.error((e as Error).message ?? "Failed to update location"),
      },
    );
  }

  const activeBuses = busLocations.filter((b) => b.isActive);

  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Navigation size={16} className="text-primary" />
          </div>
          <div>
            <h2 className="font-display font-bold text-foreground">
              Live Bus Tracking
            </h2>
            <p className="text-xs text-muted-foreground">
              Auto-refreshes every 10 seconds
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Clock size={11} /> Last refreshed: {lastRefreshed}
          </span>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              refetch();
              setLastRefreshed(new Date().toLocaleTimeString());
            }}
            data-ocid="transport.tracking.refresh_button"
            type="button"
          >
            <RefreshCw size={13} className="mr-1.5" /> Refresh Now
          </Button>
        </div>
      </div>

      {/* Map toggle */}
      {mapsApiKey && (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setUseGoogleMaps(true)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
              useGoogleMaps
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-foreground border-border hover:border-primary/40"
            }`}
            data-ocid="transport.tracking.google_maps_toggle"
          >
            Google Maps
          </button>
          <button
            type="button"
            onClick={() => setUseGoogleMaps(false)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
              !useGoogleMaps
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-foreground border-border hover:border-primary/40"
            }`}
            data-ocid="transport.tracking.osm_toggle"
          >
            OpenStreetMap
          </button>
        </div>
      )}

      {/* Map Section */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/20">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <MapPin size={15} className="text-primary" /> Live Map
            {activeBuses.length > 0 ? (
              <span className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
                <span className="size-1.5 rounded-full bg-green-500 inline-block animate-pulse" />
                {activeBuses.length} bus{activeBuses.length !== 1 ? "es" : ""}{" "}
                online
              </span>
            ) : (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <WifiOff size={11} /> No buses online
              </span>
            )}
          </div>
          {useGoogleMaps && mapsApiKey ? (
            <span className="text-xs text-primary flex items-center gap-1">
              <span className="size-1.5 rounded-full bg-blue-500 inline-block" />
              Google Maps
            </span>
          ) : (
            <a
              href="https://www.openstreetmap.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-primary hover:underline"
            >
              Open full map \u2197
            </a>
          )}
        </div>

        {/* Map area */}
        <div className="relative" style={{ height: 320 }}>
          {useGoogleMaps && mapsApiKey ? (
            <GoogleBusMap apiKey={mapsApiKey} buses={busLocations} />
          ) : (
            <iframe
              title="School Bus Live Map"
              src={getOSMUrl()}
              className="w-full h-full border-0"
              loading="lazy"
              data-ocid="transport.tracking.map"
            />
          )}
          {activeBuses.length === 0 && (
            <div className="absolute inset-0 bg-background/60 flex flex-col items-center justify-center gap-2 pointer-events-none">
              <Wifi size={28} className="text-muted-foreground" />
              <p className="text-sm font-medium text-muted-foreground">
                No active bus locations
              </p>
              <p className="text-xs text-muted-foreground">
                Use the form below to simulate a position
              </p>
            </div>
          )}
        </div>

        {/* No API key notice */}
        {!mapsApiKey && (
          <div className="px-4 py-3 bg-blue-50 border-t border-blue-100 flex items-start gap-2">
            <Key size={14} className="text-blue-600 shrink-0 mt-0.5" />
            <p className="text-xs text-blue-700">
              <strong>Enable Google Maps:</strong> Configure your Google Maps
              API key in
              <strong> Settings → Transport Settings</strong> for a better map
              experience. Currently using OpenStreetMap.
            </p>
          </div>
        )}
      </div>

      {/* Bus Cards */}
      <div className="space-y-2">
        <h3 className="font-semibold text-sm text-foreground font-display">
          Bus Locations
        </h3>
        {busLocations.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-8 rounded-xl border border-dashed border-border bg-muted/20 text-center"
            data-ocid="transport.tracking.empty_state"
          >
            <Bus size={28} className="text-muted-foreground mb-2" />
            <p className="font-medium text-foreground">
              No buses registered yet
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Use the Manual Update form below to add a bus location, or connect
              a GPS device.
            </p>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {busLocations.map((bus: BusLocation, i: number) => (
              <div
                key={bus.busId}
                className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card hover:bg-muted/20 transition-colors"
                data-ocid={`transport.tracking.item.${i + 1}`}
              >
                <div
                  className={`size-10 rounded-lg flex items-center justify-center shrink-0 ${bus.isActive ? "bg-green-500/10" : "bg-muted/50"}`}
                >
                  <Bus
                    size={18}
                    className={
                      bus.isActive
                        ? "text-green-600 dark:text-green-400"
                        : "text-muted-foreground"
                    }
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-sm text-foreground truncate">
                      {bus.busId}
                    </p>
                    <Badge
                      variant={bus.isActive ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {bus.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 truncate">
                    {bus.routeName} &middot; Driver: {bus.driverName}
                  </p>
                  <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin size={10} /> {bus.latitude.toFixed(5)},{" "}
                      {bus.longitude.toFixed(5)}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock size={10} /> {fmtNano(bus.updatedAt)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    {mapsApiKey ? (
                      <a
                        href={`https://www.google.com/maps?q=${bus.latitude},${bus.longitude}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary hover:underline flex items-center gap-0.5"
                        data-ocid={`transport.tracking.map_link.${i + 1}`}
                      >
                        <ExternalLink size={10} /> View on Google Maps
                      </a>
                    ) : (
                      <a
                        href={`https://www.openstreetmap.org/?mlat=${bus.latitude}&mlon=${bus.longitude}&zoom=15`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary hover:underline"
                        data-ocid={`transport.tracking.map_link.${i + 1}`}
                      >
                        View on map \u2197
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Manual Location Update Form */}
      <div
        className="rounded-xl border border-border bg-card p-5 space-y-4"
        data-ocid="transport.tracking.manual_panel"
      >
        <div className="flex items-center gap-2">
          <Navigation size={16} className="text-primary" />
          <h3 className="font-semibold text-foreground font-display">
            Manual Location Update
          </h3>
        </div>
        <p className="text-sm text-muted-foreground">
          Test GPS tracking or manually update a bus position. Useful before
          hardware is installed.
        </p>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label>Bus ID / Bus Number</Label>
            <Input
              value={form.busId}
              onChange={(e) =>
                setForm((f) => ({ ...f, busId: e.target.value }))
              }
              placeholder="e.g. UP32-AB-1234"
              data-ocid="transport.tracking.bus_id.input"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Route</Label>
            <Select
              value={form.routeId}
              onValueChange={(v) => setForm((f) => ({ ...f, routeId: v }))}
            >
              <SelectTrigger data-ocid="transport.tracking.route.select">
                <SelectValue placeholder="Select route" />
              </SelectTrigger>
              <SelectContent>
                {routes.map((r) => (
                  <SelectItem key={r.id} value={r.id}>
                    {r.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Latitude</Label>
            <Input
              type="number"
              step="0.0001"
              value={form.lat}
              onChange={(e) => setForm((f) => ({ ...f, lat: e.target.value }))}
              placeholder="e.g. 26.8467"
              data-ocid="transport.tracking.lat.input"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Longitude</Label>
            <Input
              type="number"
              step="0.0001"
              value={form.lng}
              onChange={(e) => setForm((f) => ({ ...f, lng: e.target.value }))}
              placeholder="e.g. 80.9462"
              data-ocid="transport.tracking.lng.input"
            />
          </div>
        </div>
        <Button
          onClick={handleManualUpdate}
          disabled={updateLocation.isPending}
          data-ocid="transport.tracking.update_button"
          type="button"
        >
          <MapPin size={14} className="mr-1.5" />
          {updateLocation.isPending ? "Updating\u2026" : "Update Location"}
        </Button>
      </div>

      {/* Live Tracking Options */}
      <div
        className="rounded-xl border-2 border-primary/20 bg-primary/5 overflow-hidden"
        data-ocid="transport.tracking.options_card"
      >
        <div className="px-5 py-4 border-b border-primary/15 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Navigation size={18} className="text-primary" />
            <h3 className="font-display font-bold text-foreground">
              How to Enable Live Bus Tracking
            </h3>
          </div>
          <Badge className="bg-primary text-primary-foreground text-xs">
            Choose an Option
          </Badge>
        </div>
        <div className="p-5 grid gap-4 sm:grid-cols-2">
          {/* Option A */}
          <div
            className="rounded-xl border border-border bg-card p-4 space-y-3"
            data-ocid="transport.tracking.option_mobile_card"
          >
            <div className="flex items-center gap-2">
              <div className="size-9 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                <Smartphone
                  size={18}
                  className="text-blue-600 dark:text-blue-400"
                />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">
                  Option A — Driver&apos;s Mobile Phone
                </p>
                <p className="text-xs text-muted-foreground">
                  Zero hardware cost
                </p>
              </div>
            </div>
            <ul className="space-y-1.5 text-sm">
              <li className="flex items-start gap-2 text-muted-foreground">
                <span className="text-green-500 shrink-0 mt-0.5">✓</span>Works
                on any smartphone with a browser
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <span className="text-green-500 shrink-0 mt-0.5">✓</span>~5–10
                metre GPS accuracy
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <span className="text-green-500 shrink-0 mt-0.5">✓</span>Driver
                bookmarks a URL — no app install
              </li>
              <li className="flex items-start gap-2 text-destructive">
                <span className="shrink-0 mt-0.5">⚠</span>Stops if screen locks
                or browser closes
              </li>
            </ul>
            <div className="rounded-lg bg-muted/50 border border-border p-3">
              <p className="text-xs font-semibold text-foreground mb-1">
                Driver URL:
              </p>
              <div className="mt-1 bg-card border border-border rounded px-2 py-1.5 font-mono text-xs break-all select-all">
                {window.location.origin}/bus-track/{routes[0]?.id ?? "BUS_ID"}
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => {
                  const url = `${window.location.origin}/bus-track/${routes[0]?.id ?? "demo"}`;
                  navigator.clipboard
                    .writeText(url)
                    .then(() => toast.success("Driver tracking URL copied!"));
                }}
                data-ocid="transport.tracking.copy_driver_url_button"
                type="button"
              >
                <Phone size={13} className="mr-1.5" /> Copy Driver URL
              </Button>
              {"share" in navigator && (
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => {
                    const url = `${window.location.origin}/bus-track/${routes[0]?.id ?? "demo"}`;
                    navigator
                      .share({ title: "Bus Tracking Link", url })
                      .catch(() => {});
                  }}
                  data-ocid="transport.tracking.share_driver_url_button"
                  type="button"
                >
                  <Navigation size={13} className="mr-1.5" /> Share Link
                </Button>
              )}
            </div>
          </div>

          {/* Option B */}
          <div
            className="rounded-xl border-2 border-green-500/30 bg-green-500/5 p-4 space-y-3 relative"
            data-ocid="transport.tracking.option_jio_card"
          >
            <Badge className="absolute top-3 right-3 bg-green-600 text-white text-xs">
              Recommended
            </Badge>
            <div className="flex items-center gap-2">
              <div className="size-9 rounded-lg bg-green-500/10 flex items-center justify-center shrink-0">
                <Wifi
                  size={18}
                  className="text-green-600 dark:text-green-400"
                />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">
                  Option B — Google Maps + GPS Device
                </p>
                <p className="text-xs text-muted-foreground">
                  Professional live tracking
                </p>
              </div>
            </div>
            <ul className="space-y-1.5 text-sm">
              <li className="flex items-start gap-2 text-muted-foreground">
                <span className="text-green-500 shrink-0 mt-0.5">✓</span>Google
                Maps with live bus markers
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <span className="text-green-500 shrink-0 mt-0.5">✓</span>
                Auto-refresh every 10 seconds
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <span className="text-green-500 shrink-0 mt-0.5">✓</span>Bus
                details in info windows on click
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <span className="text-muted-foreground shrink-0 mt-0.5">→</span>
                Add API key in Settings → Transport Settings
              </li>
            </ul>
            <div className="rounded-lg bg-card border border-green-500/20 p-3">
              <p className="text-xs font-semibold text-foreground mb-1">
                Setup:
              </p>
              <ol className="text-xs text-muted-foreground space-y-1 list-decimal ml-4">
                <li>
                  Get a Google Maps JavaScript API key from
                  console.cloud.google.com
                </li>
                <li>Enable Maps JavaScript API and enable billing</li>
                <li>Enter the key in Settings → Transport Settings</li>
                <li>Return here — Google Maps will load automatically</li>
              </ol>
            </div>
            <a
              href="https://console.cloud.google.com/apis/library/maps-backend.googleapis.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 w-full text-sm font-medium text-green-700 dark:text-green-400 bg-green-500/10 border border-green-500/20 rounded-lg py-2 hover:bg-green-500/15 transition-colors"
              data-ocid="transport.tracking.google_maps_link"
            >
              <ExternalLink size={13} /> Get Google Maps API Key ↗
            </a>
          </div>
        </div>
        <div className="px-5 pb-4">
          <div className="flex items-start gap-2 rounded-lg bg-muted/40 border border-border p-3 text-xs text-muted-foreground">
            <Info size={13} className="shrink-0 mt-0.5" />
            <span>
              <strong>Note:</strong> Configure your Google Maps API key in
              <strong> Settings → Transport Settings</strong> to enable the
              Google Maps view. Without a key, OpenStreetMap is used as a
              fallback (no API key needed).
            </span>
          </div>
        </div>
      </div>

      {/* Hardware Setup Guide */}
      <div
        className="rounded-xl border border-border bg-card overflow-hidden"
        data-ocid="transport.tracking.guide_panel"
      >
        <button
          type="button"
          className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-muted/20 transition-colors"
          onClick={() => setGuideOpen((o) => !o)}
          data-ocid="transport.tracking.guide_toggle"
        >
          <div className="flex items-center gap-2">
            <Settings2 size={16} className="text-primary" />
            <span className="font-semibold text-foreground font-display">
              GPS Device Setup Guide
            </span>
          </div>
          {guideOpen ? (
            <ChevronUp size={16} className="text-muted-foreground" />
          ) : (
            <ChevronDown size={16} className="text-muted-foreground" />
          )}
        </button>
        {guideOpen && (
          <div className="px-5 pb-5 border-t border-border space-y-4 pt-4">
            <div
              className="flex items-start gap-2 rounded-lg bg-accent/10 border border-accent/20 p-3 text-sm"
              data-ocid="transport.tracking.guide_info"
            >
              <AlertCircle size={15} className="text-accent shrink-0 mt-0.5" />
              <span className="text-muted-foreground">
                This guide helps you set up real-time GPS tracking for school
                buses.
              </span>
            </div>
            <ol className="space-y-4 text-sm">
              <li className="flex gap-3">
                <span className="size-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  1
                </span>
                <div>
                  <p className="font-semibold text-foreground">
                    Get a Google Maps API Key
                  </p>
                  <p className="text-muted-foreground mt-0.5">
                    Visit Google Cloud Console → APIs &amp; Services → Library →
                    enable Maps JavaScript API. Create an API key and restrict
                    it to your domain.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="size-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  2
                </span>
                <div>
                  <p className="font-semibold text-foreground">
                    Enter API Key in Settings
                  </p>
                  <p className="text-muted-foreground mt-0.5">
                    Go to Settings → Transport Settings and paste your API key.
                    The live map will switch to Google Maps immediately.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="size-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  3
                </span>
                <div>
                  <p className="font-semibold text-foreground">
                    Connect GPS Hardware (optional)
                  </p>
                  <p className="text-muted-foreground mt-0.5">
                    For automatic tracking without a driver's phone, use an OBD
                    GPS device (₹1,500–3,000). Configure it to POST location to
                    this system every 30 seconds.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function TransportPage() {
  const [activeTab, setActiveTab] = useState("routes");
  const { data: routes = [] } = useRoutes();
  const [selectedRoute, setSelectedRoute] = useState<TransportRoute | null>(
    null,
  );
  const currentSession = useAppStore((s) => s.currentSession);

  return (
    <div className="flex flex-col h-full min-h-0" data-ocid="transport.page">
      {selectedRoute && (
        <RouteStudentsPanel
          route={selectedRoute}
          sessionId={currentSession}
          onClose={() => setSelectedRoute(null)}
        />
      )}
      <div className="bg-card border-b px-6 py-4 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-lg bg-primary/10 flex items-center justify-center">
            <Bus className="size-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold text-foreground">
              Transport
            </h1>
            <p className="text-sm text-muted-foreground">
              Routes, pickup points &amp; GPS tracking
            </p>
          </div>
        </div>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="flex flex-col flex-1 min-h-0"
      >
        <div className="bg-card border-b px-6 flex-shrink-0">
          <TabsList
            className="h-12 bg-transparent p-0 gap-1"
            data-ocid="transport.tabs"
          >
            <TabsTrigger
              value="routes"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md px-3"
              data-ocid="transport.routes.tab"
            >
              <Bus size={14} /> Routes &amp; Buses
            </TabsTrigger>
            <TabsTrigger
              value="points"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md px-3"
              data-ocid="transport.points.tab"
            >
              <MapPin size={14} /> Pickup Points
            </TabsTrigger>
            <TabsTrigger
              value="gps"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md px-3"
              data-ocid="transport.gps.tab"
            >
              <Navigation size={14} /> Live Tracking
            </TabsTrigger>
          </TabsList>
        </div>
        <div className="flex-1 min-h-0 overflow-auto bg-background">
          <TabsContent value="routes" className="m-0 p-0 h-full">
            <RoutesTab
              routes={routes}
              onRouteDoubleClick={(r) => setSelectedRoute(r)}
            />
          </TabsContent>
          <TabsContent value="points" className="m-0 p-0 h-full">
            <PickupPointsTab routes={routes} />
          </TabsContent>
          <TabsContent value="gps" className="m-0 p-0 h-full">
            <LiveTrackingTab routes={routes} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
