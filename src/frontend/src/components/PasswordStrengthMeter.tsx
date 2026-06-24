import { createActor } from "@/backend";
import type { PasswordPolicy, PasswordStrengthResult } from "@/backend.d";
import { useActor } from "@caffeineai/core-infrastructure";
import { useEffect, useMemo, useState } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────
export interface PasswordRule {
  label: string;
  passed: boolean;
}

export interface StrengthAnalysis {
  score: number; // 0–5
  label: string;
  color: string;
  rules: PasswordRule[];
  isStrong: boolean;
}

// ─── Hook: fetch policy + analyze password in real time ────────────────────────
export function usePasswordStrength(password: string) {
  const { actor } = useActor(createActor);
  const [policy, setPolicy] = useState<PasswordPolicy | null>(null);
  const [result, setResult] = useState<PasswordStrengthResult | null>(null);
  const [loading, setLoading] = useState(false);

  // Fetch password policy once on mount
  useEffect(() => {
    if (!actor) return;
    actor
      .getPasswordPolicy()
      .then((p) => setPolicy(p))
      .catch(() => setPolicy(null));
  }, [actor]);

  // Debounced strength check as user types
  useEffect(() => {
    if (!actor || !password) {
      setResult(null);
      return;
    }
    setLoading(true);
    const timer = setTimeout(() => {
      actor
        .checkPasswordStrength(password)
        .then((r) => setResult(r))
        .catch(() => setResult(null))
        .finally(() => setLoading(false));
    }, 250);
    return () => clearTimeout(timer);
  }, [actor, password]);

  const analysis: StrengthAnalysis = useMemo(() => {
    const score = result ? Number(result.score) : 0;
    const label = result?.labelText ?? "Enter a password";
    const passed = new Set(result?.passedRules ?? []);
    const failed = new Set(result?.failedRules ?? []);

    const rules: PasswordRule[] = [
      {
        label: `At least ${policy?.minLength ?? 8} characters`,
        passed: passed.has("minLength"),
      },
      {
        label: "One uppercase letter (A–Z)",
        passed: passed.has("uppercase"),
      },
      {
        label: "One lowercase letter (a–z)",
        passed: passed.has("lowercase"),
      },
      {
        label: "One digit (0–9)",
        passed: passed.has("digit"),
      },
      {
        label: "One special character (!@#$…)",
        passed: passed.has("special"),
      },
    ];

    // If backend returned failed rules, mark those explicitly
    for (const r of rules) {
      const key = r.label.includes("uppercase")
        ? "uppercase"
        : r.label.includes("lowercase")
          ? "lowercase"
          : r.label.includes("digit")
            ? "digit"
            : r.label.includes("special")
              ? "special"
              : "minLength";
      if (failed.has(key)) r.passed = false;
    }

    const colorMap: Record<number, string> = {
      0: "bg-muted",
      1: "bg-destructive",
      2: "bg-destructive/70",
      3: "bg-accent",
      4: "bg-primary/70",
      5: "bg-primary",
    };

    return {
      score,
      label,
      color: colorMap[score] ?? "bg-muted",
      rules,
      isStrong: score >= 4,
    };
  }, [result, policy]);

  return { analysis, loading, policy };
}

// ─── Component ───────────────────────────────────────────────────────────────
import { Check, X } from "lucide-react";

interface PasswordStrengthMeterProps {
  password: string;
  className?: string;
}

export function PasswordStrengthMeter({
  password,
  className = "",
}: PasswordStrengthMeterProps) {
  const { analysis, loading } = usePasswordStrength(password);

  if (!password) {
    return (
      <div className={`space-y-2 ${className}`}>
        <div className="flex gap-1 h-1.5">
          <div
            key="seg-1"
            className="flex-1 rounded-full bg-muted transition-colors"
          />
          <div
            key="seg-2"
            className="flex-1 rounded-full bg-muted transition-colors"
          />
          <div
            key="seg-3"
            className="flex-1 rounded-full bg-muted transition-colors"
          />
          <div
            key="seg-4"
            className="flex-1 rounded-full bg-muted transition-colors"
          />
          <div
            key="seg-5"
            className="flex-1 rounded-full bg-muted transition-colors"
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Start typing to see password strength
        </p>
      </div>
    );
  }

  return (
    <div
      className={`space-y-3 ${className}`}
      data-ocid="password_strength.panel"
    >
      {/* Strength bar */}
      <div className="flex gap-1 h-1.5">
        <div
          key="bar-1"
          className={`flex-1 rounded-full transition-all duration-300 ${
            0 < analysis.score ? analysis.color : "bg-muted"
          }`}
        />
        <div
          key="bar-2"
          className={`flex-1 rounded-full transition-all duration-300 ${
            1 < analysis.score ? analysis.color : "bg-muted"
          }`}
        />
        <div
          key="bar-3"
          className={`flex-1 rounded-full transition-all duration-300 ${
            2 < analysis.score ? analysis.color : "bg-muted"
          }`}
        />
        <div
          key="bar-4"
          className={`flex-1 rounded-full transition-all duration-300 ${
            3 < analysis.score ? analysis.color : "bg-muted"
          }`}
        />
        <div
          key="bar-5"
          className={`flex-1 rounded-full transition-all duration-300 ${
            4 < analysis.score ? analysis.color : "bg-muted"
          }`}
        />
      </div>

      {/* Label */}
      <div className="flex items-center justify-between">
        <span
          className={`text-xs font-medium ${
            analysis.isStrong ? "text-primary" : "text-muted-foreground"
          }`}
        >
          {loading ? "Analyzing…" : analysis.label}
        </span>
        <span className="text-xs text-muted-foreground">
          {analysis.score}/5
        </span>
      </div>

      {/* Rule checklist */}
      <ul className="space-y-1">
        {analysis.rules.map((rule) => (
          <li
            key={rule.label}
            className={`flex items-center gap-1.5 text-xs transition-colors ${
              rule.passed ? "text-primary" : "text-muted-foreground"
            }`}
          >
            {rule.passed ? (
              <Check className="size-3 shrink-0" />
            ) : (
              <X className="size-3 shrink-0" />
            )}
            <span>{rule.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
