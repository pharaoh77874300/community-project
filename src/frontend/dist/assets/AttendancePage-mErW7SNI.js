import { ae as createLucideIcon, af as useActor, r as reactExports, ag as useSections, a8 as useStudents, C as CLASS_ORDER, e as useActiveSessionName, j as jsxRuntimeExports, ah as CreditCard, ai as Fingerprint, aj as getClassLabel, ak as useMarkQRAttendance, al as useRoutes, B as Button, _ as getInitials, am as useSaveDeviceSettings, I as Input, U as Users, an as motion, ao as LogOut, a1 as formatDate, f as useQueryClient, ap as useQuery, aq as useMutation, ar as Wifi, as as WifiOff, m as LoaderCircle, X, H as ue, at as downloadCSV, au as __vitePreload, av as createActor } from "./index-texDnZy1.js";
import { A as AttendanceRegisterTab } from "./ExcelAttendanceGrid-DMi5MsDj.js";
import { U as UserCheck, A as AnimatePresence, a as AttendancePopup, u as useFaceApiModels, b as useGetFaceEnrolledStudents, c as useDescriptorLoader, F as FaceRecognitionCamera, d as useEnrollStudentFace, e as useRevokeStudentFace } from "./FaceRecognitionCamera-BsQqpwi1.js";
import { D as DateInput } from "./DateInput-w8oMZP_l.js";
import { C as Card, c as CardContent, a as CardHeader, b as CardTitle } from "./card-DyB4-Wf0.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DO2xFOdm.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-BIMW7n3K.js";
import { S as Settings2 } from "./settings-2-PStd1oyC.js";
import { S as ScanFace } from "./scan-face-B0o8OOpM.js";
import { Q as QrCode } from "./qr-code-CIksPdo5.js";
import { F as FileSpreadsheet } from "./file-spreadsheet-CcD1nYsA.js";
import { C as Camera } from "./camera-NJkHYNxy.js";
import { C as CircleCheckBig } from "./circle-check-big-C_gNn4Ym.js";
import { S as Search } from "./search-D3dQj8xH.js";
import { L as LogIn } from "./log-in-BAuNJm2d.js";
import { D as Download } from "./download-CjAo5tsC.js";
import { A as Activity } from "./activity-CHI7tIHK.js";
import { R as Radio } from "./radio-DDV3zIY0.js";
import { C as CircleCheck } from "./circle-check-DsC-TWN_.js";
import { C as CircleAlert } from "./circle-alert-CqVFFH4A.js";
import "./triangle-alert-B6v-pcxK.js";
import "./refresh-cw-CzH0PXqF.js";
import "./calendar-BoCxv1UQ.js";
import "./index-DsxXKWEK.js";
import "./index-DNk-Tdk1.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "9", cy: "12", r: "3", key: "u3jwor" }],
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
];
const ToggleLeft = createLucideIcon("toggle-left", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "15", cy: "12", r: "3", key: "1afu0r" }],
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
];
const ToggleRight = createLucideIcon("toggle-right", __iconNode);
function buildMatchFromStudent(student, routeName) {
  const now = /* @__PURE__ */ new Date();
  const timestamp = now.toLocaleString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });
  return {
    studentId: student.id,
    admNo: student.admNo,
    studentName: student.fullName,
    fatherName: student.fatherName,
    classLevel: student.classLevel,
    section: student.sectionId,
    routeName,
    photoUrl: student.photoUrl,
    confidence: 1,
    timestamp
  };
}
const DEVICE_CONFIG = {
  Face: {
    label: "Face Attendance",
    icon: ScanFace,
    color: "text-violet-700",
    bg: "bg-violet-50",
    tab: "face"
  },
  RFID: {
    label: "RFID Attendance",
    icon: CreditCard,
    color: "text-sky-700",
    bg: "bg-sky-50",
    tab: "rfid"
  },
  ESSLBiometric: {
    label: "ESSL Biometric",
    icon: Fingerprint,
    color: "text-emerald-700",
    bg: "bg-emerald-50",
    tab: "essl"
  },
  QR: {
    label: "QR Scanner",
    icon: QrCode,
    color: "text-amber-700",
    bg: "bg-amber-50",
    tab: "qr"
  }
};
function QRScannerTab() {
  const { data: allStudents = [] } = useStudents();
  const markQRBackend = useMarkQRAttendance();
  const { data: routes = [] } = useRoutes();
  const videoRef = reactExports.useRef(null);
  const streamRef = reactExports.useRef(null);
  const canvasRef = reactExports.useRef(null);
  const scanIntervalRef = reactExports.useRef(null);
  const popupTimerRef = reactExports.useRef(null);
  const [camStatus, setCamStatus] = reactExports.useState("idle");
  const [lastError, setLastError] = reactExports.useState(null);
  const [pendingMatch, setPendingMatch] = reactExports.useState(
    null
  );
  const [markedEntries, setMarkedEntries] = reactExports.useState([]);
  const markedIds = reactExports.useMemo(
    () => new Set(markedEntries.map((e) => e.studentId)),
    [markedEntries]
  );
  const getRouteName = reactExports.useCallback(
    (student) => {
      var _a;
      if (!student.transportRouteId) return "";
      return ((_a = routes.find((r) => r.id === student.transportRouteId)) == null ? void 0 : _a.name) ?? "";
    },
    [routes]
  );
  const startCamera = reactExports.useCallback(async () => {
    if (streamRef.current) return;
    setCamStatus("loading");
    setLastError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment",
          width: { ideal: 640 },
          height: { ideal: 480 }
        }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCamStatus("active");
    } catch (err) {
      const e = err;
      setCamStatus(
        e.name === "NotAllowedError" || e.name === "PermissionDeniedError" ? "denied" : "error"
      );
    }
  }, []);
  const stopCamera = reactExports.useCallback(() => {
    var _a;
    if (scanIntervalRef.current) clearInterval(scanIntervalRef.current);
    for (const t of ((_a = streamRef.current) == null ? void 0 : _a.getTracks()) ?? []) t.stop();
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setCamStatus("idle");
  }, []);
  reactExports.useEffect(() => {
    return () => {
      stopCamera();
      if (popupTimerRef.current) clearTimeout(popupTimerRef.current);
    };
  }, [stopCamera]);
  reactExports.useEffect(() => {
    if (camStatus !== "active") return;
    const scanFrame = async () => {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (!video || !canvas || video.readyState < 2) return;
      const w = video.videoWidth || 320;
      const h = video.videoHeight || 240;
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(video, 0, 0, w, h);
      try {
        const BarcodeDetector = window.BarcodeDetector;
        if (!BarcodeDetector) {
          setLastError(
            "QR scanning requires Chrome or Edge. Use manual entry instead."
          );
          if (scanIntervalRef.current) clearInterval(scanIntervalRef.current);
          return;
        }
        const detector = new BarcodeDetector({ formats: ["qr_code"] });
        const codes = await detector.detect(canvas);
        if (!codes.length) return;
        const admNo = codes[0].rawValue.trim();
        const student = allStudents.find(
          (s) => s.admNo === admNo && !s.isDiscontinued
        );
        if (!student) {
          setLastError(`Admission no. "${admNo}" not found`);
          setTimeout(() => setLastError(null), 2500);
          return;
        }
        if (markedIds.has(student.id)) return;
        const routeName = getRouteName(student);
        const match = buildMatchFromStudent(student, routeName);
        setMarkedEntries((prev) => [...prev, match]);
        setPendingMatch(match);
        setLastError(null);
        if (popupTimerRef.current) clearTimeout(popupTimerRef.current);
        popupTimerRef.current = setTimeout(() => setPendingMatch(null), 3e3);
        ue.success(`${student.fullName} marked via QR`);
        markQRBackend.mutate({
          admNo,
          studentId: String((student == null ? void 0 : student.id) ?? ""),
          studentName: (student == null ? void 0 : student.fullName) ?? admNo,
          classLevel: (student == null ? void 0 : student.classLevel) ?? "",
          section: (student == null ? void 0 : student.sectionId) ?? "",
          date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
        });
      } catch {
      }
    };
    scanIntervalRef.current = setInterval(scanFrame, 600);
    return () => {
      if (scanIntervalRef.current) clearInterval(scanIntervalRef.current);
    };
  }, [camStatus, allStudents, markedIds, getRouteName, markQRBackend]);
  reactExports.useEffect(() => {
    let buffer = "";
    let lastKeyTime = 0;
    const handleKeyDown = (e) => {
      const now = Date.now();
      if (e.key === "Enter") {
        if (buffer.length > 2) {
          const admNo = buffer.trim();
          buffer = "";
          const student = allStudents == null ? void 0 : allStudents.find(
            (s) => String(s.admNo ?? "").toLowerCase() === admNo.toLowerCase()
          );
          if (student) {
            const date = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
            markQRBackend.mutate({
              admNo,
              studentId: String(student.id ?? ""),
              studentName: student.fullName ?? admNo,
              classLevel: student.classLevel ?? "",
              section: student.sectionId ?? "",
              date
            });
            setMarkedEntries((prev) => {
              if (prev.find((x) => x.admNo === admNo)) return prev;
              return [
                ...prev,
                buildMatchFromStudent(student, getRouteName(student))
              ];
            });
          }
        } else {
          buffer = "";
        }
        return;
      }
      if (now - lastKeyTime < 100 && e.key.length === 1) {
        buffer += e.key;
      } else if (e.key.length === 1) {
        buffer = e.key;
      }
      lastKeyTime = now;
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [allStudents, markQRBackend, getRouteName]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "attendance.qr_section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "w-5 h-5 text-amber-700" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold text-foreground", children: "QR Scanner Attendance" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: 'Tap "Start Camera" to scan student QR codes' })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full", children: [
        markedEntries.length,
        " marked"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-xl overflow-hidden bg-black aspect-video", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "video",
            {
              ref: videoRef,
              autoPlay: true,
              playsInline: true,
              muted: true,
              className: "w-full h-full object-cover",
              "data-ocid": "attendance.qr_camera_feed"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("canvas", { ref: canvasRef, className: "hidden" }),
          camStatus === "loading" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center bg-black/80 gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white text-sm", children: "Starting camera…" })
          ] }),
          camStatus === "denied" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center bg-black/85 p-6 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-10 h-10 text-red-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white text-sm text-center", children: "Camera permission denied." })
          ] }),
          camStatus === "error" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center bg-black/85 p-6 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-10 h-10 text-red-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                size: "sm",
                variant: "outline",
                className: "text-white border-white",
                onClick: startCamera,
                "data-ocid": "attendance.qr_camera_retry_button",
                children: "Retry"
              }
            )
          ] }),
          camStatus === "idle" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center bg-black/80 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-full bg-amber-500/20 p-4 border-2 border-amber-400/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "w-10 h-10 text-amber-400" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center px-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white text-sm font-medium", children: "Camera is off" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-xs mt-1", children: "Click below to start scanning" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                size: "sm",
                onClick: startCamera,
                className: "bg-amber-500 hover:bg-amber-600 text-white border-0 gap-1.5",
                "data-ocid": "attendance.qr_start_camera_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-3.5 h-3.5" }),
                  "Start Camera"
                ]
              }
            )
          ] }),
          camStatus === "active" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 pointer-events-none", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-[20%] border-2 border-amber-400/70 rounded-lg" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-[20%] left-[20%] w-5 h-5 border-t-3 border-l-3 border-amber-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-[20%] right-[20%] w-5 h-5 border-t-3 border-r-3 border-amber-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-[20%] left-[20%] w-5 h-5 border-b-3 border-l-3 border-amber-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-[20%] right-[20%] w-5 h-5 border-b-3 border-r-3 border-amber-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/70 rounded-full px-3 py-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-amber-400 animate-pulse" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white text-xs font-medium", children: "Scanning for QR…" })
            ] })
          ] }),
          lastError && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-3 left-1/2 -translate-x-1/2 bg-red-600/90 text-white text-xs px-3 py-1.5 rounded-full", children: lastError })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `w-2 h-2 rounded-full ${camStatus === "active" ? "bg-amber-500 animate-pulse" : "bg-muted-foreground"}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: camStatus === "active" ? "Scanning active" : "Camera off" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              className: "ml-auto h-7 px-2.5 text-xs gap-1",
              onClick: camStatus === "active" ? stopCamera : startCamera,
              "data-ocid": "attendance.qr_camera_toggle_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-3 h-3" }),
                camStatus === "active" ? "Stop" : "Start",
                " Camera"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-3 pb-3 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "How QR codes work:" }),
          " ",
          "Print the student's QR (from Student Profile → Print QR) showing their Admission Number. When scanned, attendance is marked instantly with the large popup notification."
        ] }) }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2 pt-4 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "w-4 h-4 text-amber-600" }),
          "QR Attendance Today",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto bg-amber-100 text-amber-800 text-xs font-bold px-2 py-0.5 rounded-full", children: markedEntries.length })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: markedEntries.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-12 text-muted-foreground",
            "data-ocid": "attendance.qr_empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "w-8 h-8 mb-2 opacity-30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-center px-4", children: [
                "No QR scans yet.",
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                "Show a student QR code to the camera."
              ] })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border max-h-[400px] overflow-y-auto", children: markedEntries.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-2.5 px-4 py-2.5",
            "data-ocid": `attendance.qr_entry.${i + 1}`,
            children: [
              entry.photoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: entry.photoUrl,
                  alt: entry.studentName,
                  className: "w-9 h-9 rounded-full object-cover border-2 border-amber-300 shrink-0"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-amber-100 flex items-center justify-center text-xs font-bold text-amber-700 shrink-0", children: getInitials(entry.studentName) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground truncate", children: entry.studentName }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground", children: [
                  entry.admNo,
                  " •",
                  " ",
                  getClassLabel(entry.classLevel)
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4 text-emerald-600 shrink-0" })
            ]
          },
          entry.studentId
        )) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: pendingMatch && /* @__PURE__ */ jsxRuntimeExports.jsx(
      AttendancePopup,
      {
        match: pendingMatch,
        onClose: () => setPendingMatch(null),
        deviceLabel: "QR Scanner"
      }
    ) })
  ] });
}
const DEVICE_OPTIONS = [
  {
    id: "essl_biometric",
    label: "ESSL Biometric",
    icon: Fingerprint,
    description: "Fingerprint scanner via ESSL device"
  },
  {
    id: "qr_scanner",
    label: "QR Scanner",
    icon: QrCode,
    description: "Scan QR codes from student ID cards"
  },
  {
    id: "rfid",
    label: "RFID Card Reader",
    icon: CreditCard,
    description: "Swipe RFID card for attendance"
  },
  {
    id: "face_recognition",
    label: "Face Recognition",
    icon: ScanFace,
    description: "Camera-based face detection"
  }
];
function DeviceSettingsPanel() {
  var _a, _b;
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();
  const { data: settings, isLoading } = useQuery({
    queryKey: ["deviceSettings"],
    queryFn: async () => {
      if (!actor)
        return {
          activeDeviceId: "essl_biometric",
          backgroundAttendanceEnabled: false
        };
      return actor.getDeviceSettings();
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
  const setActiveDevice = useMutation({
    mutationFn: async (deviceId) => {
      if (!actor) throw new Error("Not connected");
      await actor.setActiveDevice(deviceId);
    },
    onSuccess: (_, deviceId) => {
      var _a2;
      queryClient.setQueryData(
        ["deviceSettings"],
        (old) => old ? { ...old, activeDeviceId: deviceId } : old
      );
      const label = ((_a2 = DEVICE_OPTIONS.find((d) => d.id === deviceId)) == null ? void 0 : _a2.label) ?? deviceId;
      ue.success(`Active device set to ${label}`);
    },
    onError: () => ue.error("Failed to update active device")
  });
  const setBackground = useMutation({
    mutationFn: async (enabled) => {
      if (!actor) throw new Error("Not connected");
      await actor.setBackgroundAttendance(enabled);
    },
    onSuccess: (_, enabled) => {
      queryClient.setQueryData(
        ["deviceSettings"],
        (old) => old ? { ...old, backgroundAttendanceEnabled: enabled } : old
      );
      ue.success(
        enabled ? "Background attendance enabled" : "Background attendance disabled"
      );
    },
    onError: () => ue.error("Failed to update background attendance mode")
  });
  const activeId = (settings == null ? void 0 : settings.activeDeviceId) ?? "essl_biometric";
  const bgEnabled = (settings == null ? void 0 : settings.backgroundAttendanceEnabled) ?? false;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "attendance.device_settings_section", children: [
    bgEnabled && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-3 rounded-xl border border-emerald-300 bg-emerald-50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-3 w-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative inline-flex rounded-full h-3 w-3 bg-emerald-500" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-emerald-800", children: "Device running in background" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-emerald-700", children: [
          ((_a = DEVICE_OPTIONS.find((d) => d.id === activeId)) == null ? void 0 : _a.label) ?? activeId,
          " ",
          "is actively tracking attendance"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-4 h-4 text-emerald-600 shrink-0" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-2 pt-4 px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { className: "w-4 h-4 text-primary" }),
          "Active Attendance Device"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Only the selected device will auto-start and run in background mode." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "px-4 pb-4", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "h-16 rounded-xl bg-muted/40 animate-pulse"
        },
        i
      )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: DEVICE_OPTIONS.map((device) => {
        const Icon = device.icon;
        const isActive = activeId === device.id;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => !setActiveDevice.isPending && setActiveDevice.mutate(device.id),
            className: [
              "flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-left transition-all",
              isActive ? "border-primary bg-primary/5 shadow-sm" : "border-border bg-card hover:border-primary/40 hover:bg-muted/30"
            ].join(" "),
            "data-ocid": `attendance.device_option.${device.id}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${isActive ? "bg-primary/10" : "bg-muted"}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Icon,
                    {
                      className: `w-5 h-5 ${isActive ? "text-primary" : "text-muted-foreground"}`
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: `text-sm font-semibold truncate ${isActive ? "text-primary" : "text-foreground"}`,
                    children: device.label
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: device.description })
              ] }),
              isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5 text-primary shrink-0" })
            ]
          },
          device.id
        );
      }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "px-4 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${bgEnabled ? "bg-emerald-100" : "bg-muted"}`,
            children: bgEnabled ? /* @__PURE__ */ jsxRuntimeExports.jsx(Wifi, { className: "w-5 h-5 text-emerald-700" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(WifiOff, { className: "w-5 h-5 text-muted-foreground" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Background Attendance Mode" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "When enabled, the selected device continues marking attendance automatically without requiring the attendance page to be open." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "aria-label": bgEnabled ? "Disable background attendance" : "Enable background attendance",
            onClick: () => !setBackground.isPending && setBackground.mutate(!bgEnabled),
            className: "shrink-0 mt-0.5",
            "data-ocid": "attendance.background_mode_toggle",
            children: bgEnabled ? /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleRight, { className: "w-8 h-8 text-emerald-600" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleLeft, { className: "w-8 h-8 text-muted-foreground" })
          }
        )
      ] }),
      bgEnabled && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-start gap-2 px-3 py-2.5 rounded-lg bg-amber-50 border border-amber-200", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 text-amber-600 shrink-0 mt-0.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-amber-800", children: [
          "Background mode is active. The",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: ((_b = DEVICE_OPTIONS.find((d) => d.id === activeId)) == null ? void 0 : _b.label) ?? activeId }),
          " ",
          "device is processing attendance. Disable this to stop background tracking."
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Note:" }),
      " Device connection settings (IP address, port, password) are configured in",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Settings → Attendance Devices" }),
      ". The controls above only select which device is active and whether background tracking is on."
    ] }) }) })
  ] });
}
function todayISO() {
  return (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
}
function nowTime() {
  return (/* @__PURE__ */ new Date()).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });
}
function dayOfWeek(iso) {
  return new Date(iso).toLocaleDateString("en-IN", { weekday: "long" });
}
function lsKey(device, date) {
  return `device_att_${device}_${date}`;
}
function loadRecords(device, date) {
  try {
    const raw = localStorage.getItem(lsKey(device, date));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
function saveRecords(device, date, recs) {
  localStorage.setItem(lsKey(device, date), JSON.stringify(recs));
}
function StatusBadge({
  status
}) {
  if (!status) return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "—" });
  const variants = {
    Present: "bg-emerald-100 text-emerald-800 border-emerald-200",
    Absent: "bg-red-100 text-red-800 border-red-200",
    "Half Day": "bg-amber-100 text-amber-800 border-amber-200"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border ${variants[status] ?? ""}`,
      children: status
    }
  );
}
function useCameraStream(active) {
  const videoRef = reactExports.useRef(null);
  const streamRef = reactExports.useRef(null);
  const [status, setStatus] = reactExports.useState("idle");
  const startCamera = reactExports.useCallback(async () => {
    if (streamRef.current) return;
    setStatus("loading");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setStatus("active");
    } catch (err) {
      const e = err;
      if (e.name === "NotAllowedError" || e.name === "PermissionDeniedError") {
        setStatus("denied");
      } else {
        setStatus("error");
      }
    }
  }, []);
  const stopCamera = reactExports.useCallback(() => {
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) track.stop();
      streamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
    setStatus("idle");
  }, []);
  reactExports.useEffect(() => {
    if (active) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => {
      stopCamera();
    };
  }, [active, startCamera, stopCamera]);
  const capture = reactExports.useCallback(() => {
    const video = videoRef.current;
    if (!video || status !== "active") return null;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 320;
    canvas.height = video.videoHeight || 240;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.85);
  }, [status]);
  return { videoRef, status, startCamera, stopCamera, capture };
}
function EnrollModal({ student, onClose, onEnrolled }) {
  const [mode, setMode] = reactExports.useState("profile");
  const [capturedPhoto, setCapturedPhoto] = reactExports.useState(null);
  const { videoRef, status, startCamera, stopCamera, capture } = useCameraStream(mode === "camera" && !capturedPhoto);
  const handleCapture = () => {
    const dataUrl = capture();
    if (dataUrl) {
      setCapturedPhoto(dataUrl);
      stopCamera();
    }
  };
  const handleConfirmEnroll = async () => {
    const photo = mode === "profile" ? student.photoUrl : capturedPhoto ?? "";
    if (!photo) {
      ue.error(
        "No photo available. Please capture a photo or add a profile photo."
      );
      return;
    }
    let descriptorJson = "";
    try {
      const faceapi = await __vitePreload(() => import("./face-api.esm-DrfIR0ne.js"), true ? [] : void 0);
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = photo;
      await new Promise((res) => {
        img.onload = () => res();
        img.onerror = () => res();
      });
      const det = await faceapi.detectSingleFace(img, new faceapi.TinyFaceDetectorOptions()).withFaceLandmarks().withFaceDescriptor();
      if (det == null ? void 0 : det.descriptor) {
        descriptorJson = JSON.stringify(Array.from(det.descriptor));
      }
    } catch {
    }
    const rec = {
      studentId: student.id,
      admNo: student.admNo,
      studentName: student.fullName,
      enrolledBy: "Admin",
      photoUrl: photo,
      descriptorJson,
      date: todayISO()
    };
    onEnrolled(rec);
    ue.success(`${student.fullName} enrolled successfully`);
    onClose();
  };
  mode === "profile" ? student.photoUrl : capturedPhoto;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4",
      "data-ocid": "face.enroll_modal",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { scale: 0.95, opacity: 0 },
          animate: { scale: 1, opacity: 1 },
          exit: { scale: 0.95, opacity: 0 },
          className: "bg-card rounded-2xl shadow-2xl w-full max-w-md overflow-hidden",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-4 border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground", children: "Enroll Face" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                  student.fullName,
                  " · ",
                  student.admNo
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "ghost",
                  size: "icon",
                  onClick: onClose,
                  "data-ocid": "face.enroll_modal_close_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  size: "sm",
                  variant: mode === "profile" ? "default" : "outline",
                  onClick: () => {
                    setMode("profile");
                    stopCamera();
                    setCapturedPhoto(null);
                  },
                  className: "flex-1 text-xs",
                  "data-ocid": "face.enroll_use_profile_button",
                  children: "Use Profile Photo"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  size: "sm",
                  variant: mode === "camera" ? "default" : "outline",
                  onClick: () => {
                    setMode("camera");
                    setCapturedPhoto(null);
                  },
                  className: "flex-1 text-xs",
                  "data-ocid": "face.enroll_capture_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-3.5 h-3.5 mr-1" }),
                    "Capture New Photo"
                  ]
                }
              )
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-4", children: mode === "profile" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-center gap-3", children: student.photoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: student.photoUrl,
                alt: student.fullName,
                className: "w-40 h-40 rounded-xl object-cover border-2 border-border"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-40 h-40 rounded-xl bg-muted flex flex-col items-center justify-center border-2 border-dashed border-border text-muted-foreground gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-8 h-8 opacity-40" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-center px-4", children: [
                "No profile photo.",
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                'Use "Capture New Photo" instead.'
              ] })
            ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-center gap-3", children: capturedPhoto ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: capturedPhoto,
                  alt: "Captured",
                  className: "w-40 h-40 rounded-xl object-cover border-2 border-emerald-400"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setCapturedPhoto(null);
                  },
                  className: "absolute top-1 right-1 bg-black/60 text-white rounded-full w-5 h-5 flex items-center justify-center",
                  "aria-label": "Retake photo",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
                }
              )
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl overflow-hidden bg-black aspect-video relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "video",
                  {
                    ref: videoRef,
                    autoPlay: true,
                    playsInline: true,
                    muted: true,
                    className: "w-full h-full object-cover"
                  }
                ),
                status === "loading" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center bg-black/70", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white text-sm animate-pulse", children: "Starting camera…" }) }),
                status === "denied" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center bg-black/80 p-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-8 h-8 text-red-400 mb-2" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white text-xs text-center", children: [
                    "Camera permission denied.",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                    "Please allow camera access in browser settings."
                  ] })
                ] }),
                status === "error" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center bg-black/80 p-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white text-xs text-center", children: [
                    "Camera not available.",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                    "Try again or use profile photo."
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      size: "sm",
                      variant: "outline",
                      className: "mt-2 text-white border-white",
                      onClick: startCamera,
                      children: "Retry"
                    }
                  )
                ] })
              ] }),
              status === "active" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  size: "sm",
                  onClick: handleCapture,
                  className: "mt-2 w-full gap-1.5",
                  "data-ocid": "face.enroll_snapshot_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-3.5 h-3.5" }),
                    "Take Snapshot"
                  ]
                }
              )
            ] }) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pb-5 flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  className: "flex-1",
                  onClick: onClose,
                  "data-ocid": "face.enroll_cancel_button",
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  className: "flex-1",
                  disabled: mode === "camera" && !capturedPhoto,
                  onClick: handleConfirmEnroll,
                  "data-ocid": "face.enroll_confirm_button",
                  children: "Confirm Enroll"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function FaceEnrollTab() {
  const { data: allStudents = [] } = useStudents();
  const {
    data: enrolledFaces = [],
    isLoading: enrolledLoading,
    refetch: refetchEnrolled
  } = useGetFaceEnrolledStudents();
  const { mutateAsync: enrollFaceBackend } = useEnrollStudentFace();
  const { mutateAsync: revokeFaceBackend } = useRevokeStudentFace();
  const [enrollingStudent, setEnrollingStudent] = reactExports.useState(
    null
  );
  const [search, setSearch] = reactExports.useState("");
  const [bulkProgress, setBulkProgress] = reactExports.useState({ active: false, current: 0, total: 0, failed: 0 });
  const enrolledIds = reactExports.useMemo(
    () => new Set(enrolledFaces.map((e) => e.studentId)),
    [enrolledFaces]
  );
  const handleEnrolled = async (rec) => {
    try {
      await enrollFaceBackend({
        studentId: rec.studentId,
        admNo: rec.admNo,
        enrolledBy: rec.enrolledBy,
        photoUrl: rec.photoUrl,
        descriptorJson: rec.descriptorJson
      });
      await refetchEnrolled();
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Enrollment save failed");
    }
  };
  const handleRevoke = async (studentId) => {
    try {
      await revokeFaceBackend(studentId);
      await refetchEnrolled();
      ue.success("Face enrollment removed");
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Revoke failed");
    }
  };
  const handleBulkAutoEnroll = async () => {
    const faceapi = await __vitePreload(() => import("./face-api.esm-DrfIR0ne.js"), true ? [] : void 0);
    const unenrolled = activeStudents.filter(
      (s) => !enrolledIds.has(s.id) && s.photoUrl
    );
    if (unenrolled.length === 0) {
      ue.info("All students with profile photos are already enrolled.");
      return;
    }
    setBulkProgress({
      active: true,
      current: 0,
      total: unenrolled.length,
      failed: 0
    });
    let failed = 0;
    for (let i = 0; i < unenrolled.length; i++) {
      const student = unenrolled[i];
      setBulkProgress((p) => ({ ...p, current: i + 1 }));
      try {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.src = student.photoUrl;
        await new Promise((res, rej) => {
          img.onload = () => res();
          img.onerror = () => rej(new Error("img load failed"));
          setTimeout(() => rej(new Error("timeout")), 8e3);
        });
        const det = await faceapi.detectSingleFace(img, new faceapi.TinyFaceDetectorOptions()).withFaceLandmarks().withFaceDescriptor();
        const descriptorJson = (det == null ? void 0 : det.descriptor) ? JSON.stringify(Array.from(det.descriptor)) : "";
        if (!descriptorJson) {
          failed++;
          continue;
        }
        await enrollFaceBackend({
          studentId: student.id,
          admNo: student.admNo,
          enrolledBy: "Admin (Auto)",
          photoUrl: student.photoUrl,
          descriptorJson
        });
      } catch {
        failed++;
      }
    }
    await refetchEnrolled();
    setBulkProgress((p) => ({ ...p, active: false, failed }));
    ue.success(
      `Bulk enrollment complete. ${unenrolled.length - failed} enrolled, ${failed} failed (no face detected).`
    );
  };
  const activeStudents = allStudents.filter((s) => !s.isDiscontinued);
  const filtered = search.trim() ? activeStudents.filter(
    (s) => s.fullName.toLowerCase().includes(search.toLowerCase()) || s.admNo.includes(search)
  ) : activeStudents;
  const enrolledCount = activeStudents.filter(
    (s) => enrolledIds.has(s.id)
  ).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "face.enroll_section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4 pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-emerald-700", children: enrolledLoading ? "…" : enrolledCount }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Enrolled" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4 pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-amber-700", children: enrolledLoading ? "…" : activeStudents.length - enrolledCount }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Not Enrolled" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4 pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-primary", children: activeStudents.length }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Total Students" })
      ] }) })
    ] }),
    activeStudents.filter((s) => !enrolledIds.has(s.id) && s.photoUrl).length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-violet-200 bg-violet-50/50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-4 pb-4", children: bulkProgress.active ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin text-violet-700 shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-violet-800", children: [
          "Enrolling student ",
          bulkProgress.current,
          " of",
          " ",
          bulkProgress.total,
          "…"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1.5 h-1.5 rounded-full bg-violet-200 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-full bg-violet-600 rounded-full transition-all",
            style: {
              width: `${bulkProgress.current / bulkProgress.total * 100}%`
            }
          }
        ) })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-violet-800", children: "Auto-Enroll from Profile Photos" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-violet-700 mt-0.5", children: [
          activeStudents.filter(
            (s) => !enrolledIds.has(s.id) && s.photoUrl
          ).length,
          " ",
          "students have profile photos but are not enrolled"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          size: "sm",
          className: "gap-1.5 bg-violet-600 hover:bg-violet-700 text-white shrink-0",
          onClick: handleBulkAutoEnroll,
          "data-ocid": "face.bulk_enroll_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ScanFace, { className: "w-3.5 h-3.5" }),
            "Auto-Enroll All"
          ]
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-3 pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          placeholder: "Search by name or admission number…",
          value: search,
          onChange: (e) => setSearch(e.target.value),
          className: "pl-8 text-sm",
          "data-ocid": "face.enroll_search_input"
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: enrolledLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center py-10 gap-2 text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: "Loading enrollment data…" })
    ] }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center py-10 text-muted-foreground",
        "data-ocid": "face.enroll_empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-8 h-8 mb-2 opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "No students found." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/40", children: [
        "Adm No",
        "Student Name",
        "Class",
        "Status",
        "Action"
      ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "th",
        {
          className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground whitespace-nowrap",
          children: h
        },
        h
      )) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((student, i) => {
        const isEnrolled = enrolledIds.has(student.id);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-b border-border last:border-0 hover:bg-muted/20 transition-colors",
            "data-ocid": `face.enroll_student_row.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground text-xs tabular-nums", children: student.admNo }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                student.photoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: student.photoUrl,
                    alt: student.fullName,
                    className: "w-8 h-8 rounded-full object-cover border border-border"
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary", children: getInitials(student.fullName) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground truncate max-w-[160px]", children: student.fullName })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground text-xs", children: getClassLabel(student.classLevel) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: isEnrolled ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "w-3 h-3" }),
                "Enrolled"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-muted text-muted-foreground border border-border", children: student.photoUrl ? "Not Enrolled" : "No Photo" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    size: "sm",
                    variant: "outline",
                    className: "h-7 px-2.5 text-xs gap-1",
                    onClick: () => setEnrollingStudent(student),
                    disabled: !student.photoUrl,
                    "data-ocid": `face.enroll_button.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ScanFace, { className: "w-3 h-3" }),
                      isEnrolled ? "Re-Enroll" : "Enroll"
                    ]
                  }
                ),
                isEnrolled && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    size: "sm",
                    variant: "outline",
                    className: "h-7 px-2.5 text-xs text-red-700 border-red-300 hover:bg-red-50",
                    onClick: () => handleRevoke(student.id),
                    "data-ocid": `face.revoke_button.${i + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
                  }
                )
              ] }) })
            ]
          },
          student.id
        );
      }) })
    ] }) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: enrollingStudent && /* @__PURE__ */ jsxRuntimeExports.jsx(
      EnrollModal,
      {
        student: enrollingStudent,
        onClose: () => setEnrollingStudent(null),
        onEnrolled: handleEnrolled
      }
    ) })
  ] });
}
function FaceAttendanceRecordTab() {
  const { data: allStudents = [] } = useStudents();
  const { data: routes = [] } = useRoutes();
  const {
    status: modelStatus,
    error: modelError,
    load: loadModels
  } = useFaceApiModels();
  const { data: enrolledFaces = [], isLoading: enrolledLoading } = useGetFaceEnrolledStudents();
  const studentInfoMap = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    for (const s of allStudents) {
      const route = routes.find((r) => r.id === s.transportRouteId);
      map.set(s.id, {
        name: s.fullName,
        admNo: s.admNo,
        fatherName: s.fatherName,
        classLevel: s.classLevel,
        section: s.sectionId,
        routeName: (route == null ? void 0 : route.name) ?? "",
        photoUrl: s.photoUrl
      });
    }
    for (const e of enrolledFaces) {
      if (!map.has(e.studentId) && e.admNo) {
        const match = allStudents.find((s) => s.admNo === e.admNo);
        if (match) {
          const route = routes.find((r) => r.id === match.transportRouteId);
          map.set(e.studentId, {
            name: match.fullName,
            admNo: match.admNo,
            fatherName: match.fatherName,
            classLevel: match.classLevel,
            section: match.sectionId,
            routeName: (route == null ? void 0 : route.name) ?? "",
            photoUrl: match.photoUrl || e.photoUrl
          });
        }
      }
    }
    return map;
  }, [allStudents, routes, enrolledFaces]);
  const {
    descriptors,
    loading: descriptorLoading,
    progress: descriptorProgress,
    load: loadDescriptors
  } = useDescriptorLoader(enrolledFaces, studentInfoMap);
  reactExports.useEffect(() => {
    loadModels();
  }, [loadModels]);
  reactExports.useEffect(() => {
    if (modelStatus === "ready" && enrolledFaces.length > 0) {
      loadDescriptors();
    }
  }, [modelStatus, enrolledFaces.length, loadDescriptors]);
  const [markedEntries, setMarkedEntries] = reactExports.useState([]);
  const handleMarkPresent = reactExports.useCallback(
    (match) => {
      if (markedEntries.some((e) => e.studentId === match.studentId)) return;
      const now = /* @__PURE__ */ new Date();
      const time = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      });
      setMarkedEntries((prev) => [
        ...prev,
        {
          studentId: match.studentId,
          admNo: match.admNo,
          studentName: match.studentName,
          classLevel: match.classLevel,
          section: match.section,
          routeName: match.routeName,
          photoUrl: match.photoUrl,
          time,
          confidence: match.confidence
        }
      ]);
    },
    [markedEntries]
  );
  const activeStudents = allStudents.filter((s) => !s.isDiscontinued);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    FaceRecognitionCamera,
    {
      students: activeStudents,
      descriptors,
      descriptorLoading,
      descriptorProgress,
      modelStatus,
      modelError,
      onRetryModels: loadModels,
      onMarkPresent: handleMarkPresent,
      markedEntries,
      enrolledCount: enrolledFaces.length,
      enrolledLoading
    }
  );
}
function FaceTab() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "record", className: "space-y-4", "data-ocid": "face.sub_tabs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "h-auto gap-1 p-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        TabsTrigger,
        {
          value: "record",
          className: "gap-1.5",
          "data-ocid": "face.record_tab",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ScanFace, { className: "w-3.5 h-3.5" }),
            "Take Attendance"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        TabsTrigger,
        {
          value: "enroll",
          className: "gap-1.5",
          "data-ocid": "face.enroll_tab",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "w-3.5 h-3.5" }),
            "Enroll Students"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "record", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FaceAttendanceRecordTab, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "enroll", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FaceEnrollTab, {}) })
  ] });
}
function DeviceAttendanceTab({ device }) {
  var _a;
  const cfg = DEVICE_CONFIG[device];
  const DeviceIcon = cfg.icon;
  const { data: allStudents = [] } = useStudents();
  const { data: allSections = [] } = useSections();
  const availableClasses = CLASS_ORDER.filter(
    (cl) => allStudents.some((s) => s.classLevel === cl)
  );
  const [date, setDate] = reactExports.useState(todayISO());
  const [classLevel, setClassLevel] = reactExports.useState(
    availableClasses[0] ?? "Class1"
  );
  const [sectionId, setSectionId] = reactExports.useState("");
  const [search, setSearch] = reactExports.useState("");
  const [records, setRecords] = reactExports.useState([]);
  const [flashId, setFlashId] = reactExports.useState(null);
  const [rfidInput, setRfidInput] = reactExports.useState("");
  const [rfidMatch, setRfidMatch] = reactExports.useState(null);
  const [esslIp, setEsslIp] = reactExports.useState("");
  const [esslPort, setEsslPort] = reactExports.useState("9999");
  const [esslDeviceId, setEsslDeviceId] = reactExports.useState("");
  const saveDeviceSettings = useSaveDeviceSettings();
  const sections = allSections.filter((s) => s.classLevel === classLevel);
  const sectionsRef = reactExports.useRef(sections);
  sectionsRef.current = sections;
  const sectionsLen = sections.length;
  reactExports.useEffect(() => {
    const secs = sectionsRef.current;
    if (secs.length > 0 && !sectionId) {
      setSectionId(secs[0].id);
    }
  }, [sectionsLen, sectionId]);
  reactExports.useEffect(() => {
    setRecords(loadRecords(device, date));
  }, [device, date]);
  const handleClassChange = (val) => {
    var _a2;
    const cl = val;
    setClassLevel(cl);
    const secs = allSections.filter((s) => s.classLevel === cl);
    setSectionId(((_a2 = secs[0]) == null ? void 0 : _a2.id) ?? "");
  };
  const students = allStudents.filter(
    (s) => s.classLevel === classLevel && s.sectionId === sectionId && !s.isDiscontinued
  );
  const sectionName = ((_a = sections.find((s) => s.id === sectionId)) == null ? void 0 : _a.name) ?? "A";
  const filtered = search.trim() ? students.filter(
    (s) => s.fullName.toLowerCase().includes(search.toLowerCase()) || s.admNo.includes(search)
  ) : students;
  function getRecord(studentId) {
    return records.find((r) => r.studentId === studentId);
  }
  const handleRfidScan = (cardId) => {
    const s = allStudents.find(
      (st) => st.admNo === cardId || st.rfidCardId === cardId
    );
    if (s) {
      setRfidMatch(s);
      markIn(s);
    }
  };
  function markIn(student) {
    const existing = getRecord(student.id);
    if (existing) return;
    const newRec = {
      id: Date.now(),
      studentId: student.id,
      studentName: student.fullName,
      classLevel: student.classLevel,
      section: sectionName,
      admNo: student.admNo,
      deviceType: device,
      inTime: nowTime(),
      outTime: null,
      date,
      status: "Present"
    };
    const updated = [...records, newRec];
    setRecords(updated);
    saveRecords(device, date, updated);
    setFlashId(student.id);
    setTimeout(() => setFlashId(null), 1200);
    ue.success(`${student.fullName} marked IN`);
  }
  function markOut(student) {
    const existing = getRecord(student.id);
    if (!existing || existing.outTime) return;
    const outTime = nowTime();
    let status = "Present";
    if (existing.inTime) {
      const [ih, im] = existing.inTime.split(":").map(Number);
      const [oh, om] = outTime.split(":").map(Number);
      const diff = oh * 60 + om - (ih * 60 + im);
      if (diff < 240) status = "Half Day";
    }
    const updated = records.map(
      (r) => r.studentId === student.id ? { ...r, outTime, status } : r
    );
    setRecords(updated);
    saveRecords(device, date, updated);
    setFlashId(`${student.id}_out`);
    setTimeout(() => setFlashId(null), 1200);
    ue.success(`${student.fullName} marked OUT`);
  }
  const presentCount = records.filter((r) => r.status === "Present").length;
  const halfDayCount = records.filter((r) => r.status === "Half Day").length;
  const totalStudents = students.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `w-10 h-10 rounded-xl ${cfg.bg} flex items-center justify-center`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(DeviceIcon, { className: `w-5 h-5 ${cfg.color}` })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold text-foreground", children: cfg.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          "Track IN / OUT times with ",
          cfg.label
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex items-center gap-3 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-emerald-700 font-medium", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-emerald-500 inline-block" }),
          presentCount,
          " Present"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-amber-700 font-medium", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-amber-400 inline-block" }),
          halfDayCount,
          " Half Day"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
          "/ ",
          totalStudents,
          " Total"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-4 pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 items-end", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        DateInput,
        {
          label: "Date",
          value: date,
          onChange: setDate,
          "data-ocid": `attendance.${cfg.tab}_date_input`
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: `${cfg.tab}-class`,
            className: "text-xs font-medium text-muted-foreground",
            children: "Class"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: classLevel, onValueChange: handleClassChange, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SelectTrigger,
            {
              id: `${cfg.tab}-class`,
              className: "w-36",
              "data-ocid": `attendance.${cfg.tab}_class_select`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: availableClasses.map((cl) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: cl, children: getClassLabel(cl) }, cl)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: `${cfg.tab}-section`,
            className: "text-xs font-medium text-muted-foreground",
            children: "Section"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: sectionId,
            onValueChange: setSectionId,
            disabled: sections.length <= 1,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  id: `${cfg.tab}-section`,
                  className: "w-28",
                  "data-ocid": `attendance.${cfg.tab}_section_select`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Section" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: sections.map((sec) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: sec.id, children: [
                "Section ",
                sec.name
              ] }, sec.id)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1 flex-1 min-w-[200px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: `${cfg.tab}-search`,
            className: "text-xs font-medium text-muted-foreground",
            children: "Search Student"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: `${cfg.tab}-search`,
              placeholder: "Name or Adm No…",
              value: search,
              onChange: (e) => setSearch(e.target.value),
              className: "pl-8 text-sm",
              "data-ocid": `attendance.${cfg.tab}_search_input`
            }
          )
        ] })
      ] })
    ] }) }) }),
    device === "RFID" && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "mb-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium mb-2", children: "Scan RFID Card" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          placeholder: "Scan or type RFID card ID, press Enter",
          value: rfidInput,
          onChange: (e) => setRfidInput(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Enter") {
              handleRfidScan(rfidInput);
              setRfidInput("");
            }
          },
          "data-ocid": "attendance.rfid_scan_input"
        }
      ),
      rfidMatch && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-emerald-700 text-sm mt-1", children: [
        "Marked Present: ",
        rfidMatch.fullName,
        " — ",
        rfidMatch.classLevel
      ] })
    ] }) }),
    device === "ESSLBiometric" && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "mb-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium mb-2", children: "ESSL Device Settings" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Device IP",
            value: esslIp,
            onChange: (e) => setEsslIp(e.target.value),
            className: "text-sm",
            "data-ocid": "attendance.essl_ip_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Port (9999)",
            value: esslPort,
            onChange: (e) => setEsslPort(e.target.value),
            className: "text-sm",
            "data-ocid": "attendance.essl_port_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Device ID",
            value: esslDeviceId,
            onChange: (e) => setEsslDeviceId(e.target.value),
            className: "text-sm",
            "data-ocid": "attendance.essl_device_id_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          size: "sm",
          className: "mt-2",
          "data-ocid": "attendance.essl_save_button",
          onClick: () => saveDeviceSettings.mutate({
            deviceType: "essl",
            ip: esslIp,
            port: esslPort,
            deviceId: esslDeviceId,
            enabled: true
          }),
          children: "Save ESSL Settings"
        }
      ),
      saveDeviceSettings.isSuccess && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-emerald-600 text-sm mt-1", children: "ESSL device configured. Data will sync automatically when device is connected." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-12 text-muted-foreground",
        "data-ocid": `attendance.${cfg.tab}_empty_state`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-10 h-10 mb-2 opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "No students found." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/40", children: [
        "Adm. No",
        "Student Name",
        "IN Time",
        "OUT Time",
        "Status",
        "Action"
      ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "th",
        {
          className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground whitespace-nowrap",
          children: h
        },
        h
      )) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((student, i) => {
        const rec = getRecord(student.id);
        const isFlashIn = flashId === student.id;
        const isFlashOut = flashId === `${student.id}_out`;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.tr,
          {
            initial: { opacity: 0, x: -8 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: i * 0.03 },
            className: [
              "border-b border-border last:border-0 transition-colors",
              isFlashIn ? "bg-emerald-50" : isFlashOut ? "bg-sky-50" : "hover:bg-muted/20"
            ].join(" "),
            "data-ocid": `attendance.${cfg.tab}_student_row.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground tabular-nums", children: student.admNo }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary shrink-0", children: getInitials(student.fullName) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground truncate max-w-[140px]", children: student.fullName })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 tabular-nums", children: (rec == null ? void 0 : rec.inTime) ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-emerald-700 font-semibold text-xs", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-3.5 h-3.5" }),
                rec.inTime
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "—" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 tabular-nums", children: (rec == null ? void 0 : rec.outTime) ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-red-700 font-semibold text-xs", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-3.5 h-3.5" }),
                rec.outTime
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "—" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: (rec == null ? void 0 : rec.status) ?? null }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    size: "sm",
                    variant: "outline",
                    disabled: !!(rec == null ? void 0 : rec.inTime),
                    onClick: () => markIn(student),
                    className: "h-7 px-2.5 text-xs gap-1 text-emerald-700 border-emerald-300 hover:bg-emerald-50 disabled:opacity-40",
                    "data-ocid": `attendance.${cfg.tab}_mark_in_button.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-3 h-3" }),
                      "IN"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    size: "sm",
                    variant: "outline",
                    disabled: !(rec == null ? void 0 : rec.inTime) || !!(rec == null ? void 0 : rec.outTime),
                    onClick: () => markOut(student),
                    className: "h-7 px-2.5 text-xs gap-1 text-red-700 border-red-300 hover:bg-red-50 disabled:opacity-40",
                    "data-ocid": `attendance.${cfg.tab}_mark_out_button.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-3 h-3" }),
                      "OUT"
                    ]
                  }
                )
              ] }) })
            ]
          },
          student.id
        );
      }) })
    ] }) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: records.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2 pt-4 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DeviceIcon, { className: `w-4 h-4 ${cfg.color}` }),
            "Today's Records — ",
            formatDate(date),
            " (",
            records.length,
            " ",
            "entries)"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/40", children: [
              "Adm. No",
              "Student Name",
              "Class",
              "Section",
              "IN Time",
              "OUT Time",
              "Status"
            ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "text-left px-4 py-2 text-xs font-semibold text-muted-foreground whitespace-nowrap",
                children: h
              },
              h
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: records.map((rec, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "border-b border-border last:border-0 hover:bg-muted/20",
                "data-ocid": `attendance.${cfg.tab}_record_row.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 tabular-nums text-muted-foreground text-xs", children: rec.admNo }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 font-medium", children: rec.studentName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 text-muted-foreground", children: getClassLabel(rec.classLevel) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 text-muted-foreground", children: rec.section }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 tabular-nums text-emerald-700 font-semibold text-xs", children: rec.inTime ?? "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 tabular-nums text-red-700 font-semibold text-xs", children: rec.outTime ?? "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: rec.status }) })
                ]
              },
              rec.id
            )) })
          ] }) }) })
        ] })
      }
    ) })
  ] });
}
function buildSummaryRecords(fromDate, toDate, filterClass, filterSection, filterDevice) {
  const allRecords = [];
  const allDeviceTypes = [
    "Face",
    "RFID",
    "ESSLBiometric",
    "QR"
  ];
  for (const device of allDeviceTypes) {
    const key = `device_att_${device}_`;
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith(key)) continue;
      const dateStr = k.replace(key, "");
      if (dateStr < fromDate || dateStr > toDate) continue;
      try {
        const recs = JSON.parse(
          localStorage.getItem(k) ?? "[]"
        );
        allRecords.push(...recs);
      } catch {
      }
    }
  }
  return allRecords.filter((r) => {
    if (filterClass !== "All" && r.classLevel !== filterClass) return false;
    if (filterSection !== "All" && r.section !== filterSection) return false;
    if (filterDevice !== "All" && r.deviceType !== filterDevice) return false;
    return true;
  });
}
function AttendanceSummaryTab() {
  const [fromDate, setFromDate] = reactExports.useState(`${(/* @__PURE__ */ new Date()).getFullYear()}-04-01`);
  const [toDate, setToDate] = reactExports.useState(todayISO());
  const [filterClass, setFilterClass] = reactExports.useState("All");
  const [filterSection, setFilterSection] = reactExports.useState("All");
  const [filterDevice, setFilterDevice] = reactExports.useState(
    "All"
  );
  const [exportSuccess, setExportSuccess] = reactExports.useState(false);
  const allRecords = reactExports.useMemo(
    () => buildSummaryRecords(
      fromDate,
      toDate,
      filterClass,
      filterSection,
      filterDevice
    ),
    [fromDate, toDate, filterClass, filterSection, filterDevice]
  );
  const sections = filterClass !== "All" ? [
    ...new Set(
      allRecords.filter((r) => r.classLevel === filterClass).map((r) => r.section)
    )
  ] : [];
  const presentCount = allRecords.filter((r) => r.status === "Present").length;
  const halfDayCount = allRecords.filter((r) => r.status === "Half Day").length;
  const handleExport = () => {
    const rows = allRecords.map((r) => {
      var _a;
      return {
        Date: formatDate(r.date),
        Day: dayOfWeek(r.date),
        "Adm. No": r.admNo,
        "Student Name": r.studentName,
        Class: getClassLabel(r.classLevel),
        Section: r.section,
        "IN Time": r.inTime ?? "",
        "OUT Time": r.outTime ?? "",
        "Device Type": ((_a = DEVICE_CONFIG[r.deviceType]) == null ? void 0 : _a.label) ?? r.deviceType,
        Status: r.status
      };
    });
    downloadCSV(rows, `attendance-report-${toDate}.csv`);
    setExportSuccess(true);
    setTimeout(() => setExportSuccess(false), 3e3);
    ue.success("Attendance report exported successfully");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: [
      {
        label: "Present Records",
        value: presentCount,
        color: "text-emerald-700"
      },
      {
        label: "Half Day Records",
        value: halfDayCount,
        color: "text-amber-700"
      },
      {
        label: "Total Records",
        value: allRecords.length,
        color: "text-primary"
      }
    ].map(({ label, value, color }) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4 pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-2xl font-bold ${color}`, children: value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: label })
    ] }) }, label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-4 pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 items-end", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        DateInput,
        {
          label: "From",
          value: fromDate,
          onChange: setFromDate,
          "data-ocid": "attendance.summary_from_date"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        DateInput,
        {
          label: "To",
          value: toDate,
          onChange: setToDate,
          "data-ocid": "attendance.summary_to_date"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "summary-class",
            className: "text-xs font-medium text-muted-foreground",
            children: "Class"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: filterClass,
            onValueChange: (v) => {
              setFilterClass(v);
              setFilterSection("All");
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  id: "summary-class",
                  className: "w-36",
                  "data-ocid": "attendance.summary_class_select",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "All", children: "All Classes" }),
                CLASS_ORDER.map((cl) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: cl, children: getClassLabel(cl) }, cl))
              ] })
            ]
          }
        )
      ] }),
      filterClass !== "All" && sections.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "summary-section",
            className: "text-xs font-medium text-muted-foreground",
            children: "Section"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: filterSection, onValueChange: setFilterSection, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SelectTrigger,
            {
              id: "summary-section",
              className: "w-28",
              "data-ocid": "attendance.summary_section_select",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "All", children: "All" }),
            sections.map((sec) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: sec, children: [
              "Section ",
              sec
            ] }, sec))
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "summary-device",
            className: "text-xs font-medium text-muted-foreground",
            children: "Device"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: filterDevice,
            onValueChange: (v) => setFilterDevice(v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  id: "summary-device",
                  className: "w-40",
                  "data-ocid": "attendance.summary_device_select",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "All", children: "All Devices" }),
                ["Face", "RFID", "ESSLBiometric", "QR"].map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: d, children: DEVICE_CONFIG[d].label }, d))
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex items-end gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: exportSuccess && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.span,
          {
            initial: { opacity: 0, scale: 0.9 },
            animate: { opacity: 1, scale: 1 },
            exit: { opacity: 0 },
            className: "flex items-center gap-1.5 text-emerald-700 text-sm font-medium",
            "data-ocid": "attendance.export_success_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4" }),
              " Exported!"
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "outline",
            size: "sm",
            onClick: handleExport,
            "data-ocid": "attendance.export_button",
            className: "gap-1.5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FileSpreadsheet, { className: "w-3.5 h-3.5" }),
              "Export Excel"
            ]
          }
        )
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2 pt-4 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4 text-primary" }),
        "Attendance Records (",
        allRecords.length,
        " rows)"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-x-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "table",
          {
            className: "w-full text-sm",
            "data-ocid": "attendance.summary_table",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/40", children: [
                "Date",
                "Day",
                "Adm. No",
                "Student Name",
                "Class",
                "Section",
                "IN Time",
                "OUT Time",
                "Device",
                "Status"
              ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground whitespace-nowrap",
                  children: h
                },
                h
              )) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: allRecords.map((rec, i) => {
                var _a, _b, _c;
                const DeviceIcon = ((_a = DEVICE_CONFIG[rec.deviceType]) == null ? void 0 : _a.icon) ?? ScanFace;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "tr",
                  {
                    className: "border-b border-border last:border-0 hover:bg-muted/20 transition-colors",
                    "data-ocid": `attendance.summary_row.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 tabular-nums text-muted-foreground text-xs whitespace-nowrap", children: formatDate(rec.date) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground text-xs", children: dayOfWeek(rec.date).slice(0, 3) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 tabular-nums text-muted-foreground text-xs", children: rec.admNo }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-medium whitespace-nowrap", children: rec.studentName }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground whitespace-nowrap", children: getClassLabel(rec.classLevel) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground", children: rec.section }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 tabular-nums text-emerald-700 font-semibold text-xs", children: rec.inTime ?? "—" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 tabular-nums text-red-700 font-semibold text-xs", children: rec.outTime ?? "—" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "span",
                        {
                          className: `inline-flex items-center gap-1 text-xs font-medium ${((_b = DEVICE_CONFIG[rec.deviceType]) == null ? void 0 : _b.color) ?? ""}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(DeviceIcon, { className: "w-3.5 h-3.5" }),
                            ((_c = DEVICE_CONFIG[rec.deviceType]) == null ? void 0 : _c.label) ?? rec.deviceType
                          ]
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: rec.status }) })
                    ]
                  },
                  `${rec.id}-${i}`
                );
              }) })
            ]
          }
        ),
        allRecords.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center py-10 text-muted-foreground",
            "data-ocid": "attendance.summary_empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-8 h-8 mb-2 opacity-30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "No attendance records for the selected filters." })
            ]
          }
        )
      ] }) })
    ] })
  ] });
}
function AttendancePage() {
  const { actor } = useActor(createActor);
  const [attSettings, setAttSettings] = reactExports.useState({
    face: true,
    rfid: true,
    essl: true,
    qr: true
  });
  const [settingsLoaded, setSettingsLoaded] = reactExports.useState(false);
  const { data: allSectionsForRegister = [] } = useSections();
  const { data: allStudentsForRegister = [] } = useStudents();
  const availableRegisterClasses = CLASS_ORDER.filter(
    (cl) => allStudentsForRegister.some((s) => s.classLevel === cl)
  );
  const [registerClass, setRegisterClass] = reactExports.useState(() => "");
  const [registerSection, setRegisterSection] = reactExports.useState("");
  reactExports.useEffect(() => {
    if (!registerClass && availableRegisterClasses.length > 0) {
      const firstClass = availableRegisterClasses[0];
      setRegisterClass(firstClass);
      const secs = allSectionsForRegister.filter(
        (s) => s.classLevel === firstClass
      );
      if (secs.length > 0) setRegisterSection(secs[0].name);
    }
  }, [availableRegisterClasses.length, allSectionsForRegister.length]);
  const [registerMonth, setRegisterMonth] = reactExports.useState((/* @__PURE__ */ new Date()).getMonth() + 1);
  const [registerYear, setRegisterYear] = reactExports.useState((/* @__PURE__ */ new Date()).getFullYear());
  const { data: backendActiveSession } = useActiveSessionName();
  const sessionYear = backendActiveSession ? Number.parseInt(backendActiveSession.split("-")[0], 10) || registerYear : registerYear;
  reactExports.useEffect(() => {
    if (sessionYear) {
      setRegisterYear(sessionYear);
    }
  }, [sessionYear]);
  const regData = reactExports.useMemo(() => {
    if (!registerClass || !registerSection) return [];
    const effectiveYear = sessionYear || registerYear;
    const fromDate = `${effectiveYear}-${String(registerMonth).padStart(2, "0")}-01`;
    const lastDay = new Date(effectiveYear, registerMonth, 0).getDate();
    const toDate = `${effectiveYear}-${String(registerMonth).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;
    const records = buildSummaryRecords(
      fromDate,
      toDate,
      registerClass,
      registerSection,
      "All"
    );
    const studentMap = /* @__PURE__ */ new Map();
    for (const rec of records) {
      if (!studentMap.has(rec.admNo)) {
        studentMap.set(rec.admNo, {
          admNo: rec.admNo,
          studentName: rec.studentName,
          classLevel: rec.classLevel,
          classLabel: rec.classLevel,
          sectionName: rec.section,
          attendance: {}
        });
      }
      const row = studentMap.get(rec.admNo);
      const s = rec.status;
      const code = s === "Present" ? "P" : s === "Absent" ? "A" : s === "Half Day" ? "H" : s === "Leave" ? "L" : "";
      if (code && rec.date) row.attendance[rec.date] = code;
    }
    return Array.from(studentMap.values());
  }, [
    registerClass,
    registerSection,
    registerMonth,
    registerYear,
    sessionYear
  ]);
  const regLoading = false;
  reactExports.useEffect(() => {
    async function load() {
      if (!actor) return;
      try {
        const s = await actor.getAttendanceSettings();
        setAttSettings({ face: s.face, rfid: s.rfid, essl: s.essl, qr: s.qr });
      } catch {
      } finally {
        setSettingsLoaded(true);
      }
    }
    load();
  }, [actor]);
  const activeSystems = [
    attSettings.face && "face",
    attSettings.qr && "qr",
    attSettings.rfid && "rfid",
    attSettings.essl && "essl"
  ].filter(Boolean);
  const defaultTab = activeSystems[0] ?? "summary";
  if (!settingsLoaded && !actor) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "attendance.page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-48 bg-muted/40 rounded animate-pulse" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-full bg-muted/40 rounded animate-pulse" })
    ] });
  }
  const allInactive = activeSystems.length === 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "attendance.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Attendance" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Face, QR Scanner, RFID & ESSL Biometric — all in one place" })
    ] }) }),
    allInactive ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-16 gap-4 rounded-xl border-2 border-dashed border-border bg-muted/20",
        "data-ocid": "attendance.all_inactive.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Settings2, { className: "w-12 h-12 text-muted-foreground/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: "No attendance systems enabled" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
              "Go to ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Settings → Attendance" }),
              " to enable at least one attendance method."
            ] })
          ] })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Tabs,
      {
        defaultValue: defaultTab,
        className: "space-y-4",
        "data-ocid": "attendance.tabs",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "flex flex-wrap h-auto gap-1 p-1", children: [
            attSettings.face && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "face",
                className: "gap-1.5",
                "data-ocid": "attendance.face_tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ScanFace, { className: "w-3.5 h-3.5" }),
                  "Face"
                ]
              }
            ),
            attSettings.qr && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "qr",
                className: "gap-1.5",
                "data-ocid": "attendance.qr_tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "w-3.5 h-3.5" }),
                  "QR Scanner"
                ]
              }
            ),
            attSettings.rfid && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "rfid",
                className: "gap-1.5",
                "data-ocid": "attendance.rfid_tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-3.5 h-3.5" }),
                  "RFID"
                ]
              }
            ),
            attSettings.essl && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "essl",
                className: "gap-1.5",
                "data-ocid": "attendance.essl_tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Fingerprint, { className: "w-3.5 h-3.5" }),
                  "ESSL Biometric"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "register",
                className: "gap-1.5",
                "data-ocid": "attendance.register_tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FileSpreadsheet, { className: "w-3.5 h-3.5" }),
                  "Register"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "summary",
                className: "gap-1.5",
                "data-ocid": "attendance.summary_tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FileSpreadsheet, { className: "w-3.5 h-3.5" }),
                  "Summary & Export"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "device-settings",
                className: "gap-1.5",
                "data-ocid": "attendance.device_settings_tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Settings2, { className: "w-3.5 h-3.5" }),
                  "Device Settings"
                ]
              }
            )
          ] }),
          attSettings.face && /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "face", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FaceTab, {}) }),
          attSettings.qr && /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "qr", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QRScannerTab, {}) }),
          attSettings.rfid && /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "rfid", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DeviceAttendanceTab, { device: "RFID" }) }),
          attSettings.essl && /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "essl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DeviceAttendanceTab, { device: "ESSLBiometric" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "register", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 mb-4 p-4 bg-muted/30 rounded-lg border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: registerClass,
                  onValueChange: (cls) => {
                    var _a;
                    setRegisterClass(cls);
                    const secs = allSectionsForRegister.filter(
                      (s) => s.classLevel === cls
                    );
                    setRegisterSection(((_a = secs[0]) == null ? void 0 : _a.name) ?? "");
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        className: "w-40",
                        "data-ocid": "attendance.register_class_select",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select class" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: availableRegisterClasses.map((cls) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: cls, children: getClassLabel(cls) }, cls)) })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: registerSection,
                  onValueChange: setRegisterSection,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        className: "w-36",
                        "data-ocid": "attendance.register_section_select",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Section" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: allSectionsForRegister.filter(
                      (s) => !registerClass || s.classLevel === registerClass
                    ).map((sec) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: sec.name, children: sec.name }, sec.id)) })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: String(registerMonth),
                  onValueChange: (v) => setRegisterMonth(Number(v)),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        className: "w-36",
                        "data-ocid": "attendance.register_month_select",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Month" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: [
                      "January",
                      "February",
                      "March",
                      "April",
                      "May",
                      "June",
                      "July",
                      "August",
                      "September",
                      "October",
                      "November",
                      "December"
                    ].map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: String(i + 1), children: m }, m)) })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: String(registerYear),
                  onValueChange: (v) => setRegisterYear(Number(v)),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        className: "w-28",
                        "data-ocid": "attendance.register_year_select",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Year" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: [
                      (/* @__PURE__ */ new Date()).getFullYear() - 1,
                      (/* @__PURE__ */ new Date()).getFullYear(),
                      (/* @__PURE__ */ new Date()).getFullYear() + 1
                    ].map((y) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: String(y), children: y }, y)) })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AttendanceRegisterTab,
              {
                rows: regData,
                isLoading: regLoading,
                sessionStartYear: registerYear,
                sessionEndDate: `${sessionYear ? sessionYear + 1 : registerYear + 1}-03-31`
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "summary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AttendanceSummaryTab, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "device-settings", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DeviceSettingsPanel, {}) })
        ]
      }
    )
  ] });
}
export {
  AttendancePage as default
};
