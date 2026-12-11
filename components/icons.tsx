/**
 * ASTRA LAB icons.
 * UI icons come from Lucide (consistent 24px stroke icons); the large
 * astronomy emblems below are drawn for this project.
 * All icons are decorative (aria-hidden) unless a `title` is passed.
 */
import type { SVGProps } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BookA,
  BookOpen,
  Box,
  ChartLine,
  ChartNoAxesColumnIncreasing,
  Check,
  CircleDashed,
  Clock,
  Compass,
  Crosshair,
  Download,
  Eye,
  GraduationCap,
  Info,
  Key,
  Languages,
  Library,
  Lightbulb,
  Link as LinkIcon,
  Lock,
  Menu,
  Orbit,
  PenLine,
  Play,
  Plus,
  Printer,
  Quote,
  RotateCcw,
  Search,
  ShieldCheck,
  SkipForward,
  Sparkles,
  Sun,
  Table2,
  Target,
  Telescope,
  Trash,
  TriangleExclamationPoint,
  User,
  X,
  type LucideIcon,
} from "lucide-react";

type IconProps = Omit<SVGProps<SVGSVGElement>, "children" | "ref"> & { size?: number; title?: string };

function wrap(Icon: LucideIcon, extraClass = "") {
  function Wrapped({ size = 20, title, className = "", strokeWidth = 1.75, ...rest }: IconProps) {
    return (
      <Icon
        size={size}
        strokeWidth={Number(strokeWidth)}
        className={`${extraClass} ${className}`.trim() || undefined}
        aria-hidden={title ? undefined : true}
        aria-label={title}
        role={title ? "img" : undefined}
        focusable="false"
        {...rest}
      />
    );
  }
  return Wrapped;
}

/* Navigation & sections */
export const IconAcademy = wrap(GraduationCap);
export const IconOrbit = wrap(Orbit);
export const IconTelescope = wrap(Telescope);
export const IconMission = wrap(Crosshair);
export const IconLibrary = wrap(Library);
export const IconGuide = wrap(BookOpen);
export const IconGlossary = wrap(BookA);
export const IconCompass = wrap(Compass);
export const IconLanguage = wrap(Languages);
export const IconShield = wrap(ShieldCheck);
export const IconSpark = wrap(Sparkles);

/* Actions (arrows mirror in right-to-left pages) */
export const IconArrow = wrap(ArrowRight, "rtl:-scale-x-100");
export const IconExternal = wrap(ArrowUpRight, "rtl:-scale-x-100");
export const IconPlay = wrap(Play);
export const IconSkip = wrap(SkipForward);
export const IconReset = wrap(RotateCcw);
export const IconDownload = wrap(Download);
export const IconPrint = wrap(Printer);
export const IconPlus = wrap(Plus);
export const IconClose = wrap(X);
export const IconMenu = wrap(Menu);
export const IconSearch = wrap(Search);
export const IconTrash = wrap(Trash);
export const IconPencil = wrap(PenLine);

/* Status & meaning */
export const IconCheck = wrap(Check);
export const IconCross = IconClose;
export const IconPending = wrap(CircleDashed);
export const IconProgress = wrap(Activity);
export const IconWarning = wrap(TriangleExclamationPoint);
export const IconInfo = wrap(Info);
export const IconSimulated = wrap(Box);
export const IconObserved = wrap(Eye);
export const IconClock = wrap(Clock);
export const IconLevel = wrap(ChartNoAxesColumnIncreasing);
export const IconKey = wrap(Key);
export const IconTarget = wrap(Target);
export const IconBulb = wrap(Lightbulb);
export const IconTable = wrap(Table2);
export const IconChart = wrap(ChartLine);
export const IconLightCurve = wrap(Activity);
export const IconSun = wrap(Sun);
export const IconQuote = wrap(Quote);
export const IconLock = wrap(Lock);
export const IconUser = wrap(User);
export const IconLink = wrap(LinkIcon);

/* ───────────── Large engraved emblems (paths & missions) ───────────── */
type EmblemProps = { size?: number; className?: string };

/** LP01 — horizon dome with altitude/azimuth arcs. */
export function EmblemSkyMap({ size = 120, className }: EmblemProps) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1">
      <circle cx="60" cy="60" r="52" strokeOpacity=".35" />
      <circle cx="60" cy="60" r="52" strokeDasharray="1 4.45" strokeWidth="3" strokeOpacity=".5" />
      <circle cx="60" cy="60" r="34.7" strokeOpacity=".3" strokeDasharray="2 3" />
      <circle cx="60" cy="60" r="17.3" strokeOpacity=".3" strokeDasharray="2 3" />
      <path d="M60 8v104M8 60h104" strokeOpacity=".25" />
      <path d="M60 60 88 39" strokeWidth="1.4" />
      <path d="M60 26a34 34 0 0 1 21.5 7.6" strokeWidth="1.4" className="text-accent" stroke="currentColor" />
      <circle cx="88" cy="39" r="4.2" fill="currentColor" stroke="none" className="text-accent" />
      <circle cx="88" cy="39" r="8" strokeOpacity=".5" className="text-accent" stroke="currentColor" />
      <text x="60" y="5" textAnchor="middle" fontSize="7" fill="currentColor" stroke="none" fontFamily="var(--font-mono)">N</text>
      <text x="116" y="62.5" textAnchor="middle" fontSize="7" fill="currentColor" stroke="none" fontFamily="var(--font-mono)">E</text>
      <circle cx="60" cy="60" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** LP02 — engraved orbit with a star and focus marks. */
export function EmblemOrbit({ size = 120, className }: EmblemProps) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1">
      <ellipse cx="66" cy="60" rx="48" ry="32" strokeOpacity=".9" />
      <ellipse cx="66" cy="60" rx="34" ry="22" strokeOpacity=".3" strokeDasharray="2 3" />
      <circle cx="44" cy="60" r="9" className="text-accent" stroke="currentColor" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * Math.PI) / 6;
        return (
          <path
            key={i}
            d={`M${44 + 11.5 * Math.cos(a)} ${60 + 11.5 * Math.sin(a)}L${44 + 15 * Math.cos(a)} ${60 + 15 * Math.sin(a)}`}
            className="text-accent"
            stroke="currentColor"
          />
        );
      })}
      <circle cx="44" cy="60" r="3.2" fill="currentColor" stroke="none" className="text-accent" />
      <circle cx="114" cy="60" r="4" fill="currentColor" stroke="none" />
      <path d="M114 60v-14" strokeOpacity=".6" />
      <path d="m111 49 3-4 3 4" strokeOpacity=".6" />
      <path d="M18 60h-6M66 28v-6M66 92v6" strokeOpacity=".4" />
    </svg>
  );
}

/** LP03 — light curve with a transit dip on a plotting frame. */
export function EmblemData({ size = 120, className }: EmblemProps) {
  const pts = Array.from({ length: 40 }).map((_, i) => {
    const x = 14 + i * 2.4;
    const dip = i >= 17 && i <= 22 ? (i === 17 || i === 22 ? 7 : 14) : 0;
    const jitter = ((i * 37) % 7) - 3;
    return [x, 52 + dip + jitter * 0.9] as const;
  });
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M10 18v84h102" strokeOpacity=".6" />
      {[30, 50, 70, 90].map((y) => (
        <path key={y} d={`M10 ${y}h102`} strokeOpacity=".12" />
      ))}
      {[10, 6, 8, 6, 10].map((h, i) => (
        <path key={i} d={`M${10 + i * 25.5} 102v${h > 7 ? 4 : 2.5}`} strokeOpacity=".6" />
      ))}
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.3" fill="currentColor" stroke="none" fillOpacity=".75" />
      ))}
      <path d="M14 52h40l3 9h11l3-9h41" className="text-accent" stroke="currentColor" strokeWidth="1.4" />
      <path d="M57 78h11" strokeOpacity=".6" />
      <path d="M57 75v6M68 75v6" strokeOpacity=".6" />
    </svg>
  );
}

/** M002 — H–R style scatter. */
export function EmblemHR({ size = 120, className }: EmblemProps) {
  const ms = Array.from({ length: 26 }).map((_, i) => {
    const t = i / 25;
    return [20 + t * 80 + (((i * 53) % 9) - 4), 24 + t * 70 + (((i * 31) % 11) - 5)] as const;
  });
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M10 12v94h100" strokeOpacity=".6" />
      {ms.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.2 + ((i * 7) % 4) * 0.45} fill="currentColor" stroke="none" fillOpacity=".8" />
      ))}
      {[
        [80, 28],
        [88, 34],
        [76, 38],
        [92, 26],
      ].map(([x, y], i) => (
        <circle key={`g${i}`} cx={x} cy={y} r="3" className="text-accent" fill="currentColor" stroke="none" />
      ))}
      {[
        [30, 92],
        [36, 96],
        [26, 98],
      ].map(([x, y], i) => (
        <circle key={`w${i}`} cx={x} cy={y} r="1.4" fill="currentColor" stroke="none" />
      ))}
      <path d="M104 112H18m4-3-4 3 4 3" strokeOpacity=".5" />
    </svg>
  );
}

/** M003 — star with transiting planet. */
export function EmblemTransit({ size = 120, className }: EmblemProps) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1">
      <circle cx="60" cy="50" r="30" className="text-accent" stroke="currentColor" />
      <circle cx="60" cy="50" r="24" className="text-accent" stroke="currentColor" strokeOpacity=".4" strokeDasharray="1 3" />
      <path d="M12 58c20 6 76 6 96 0" strokeOpacity=".5" strokeDasharray="3 3" />
      <circle cx="70" cy="61" r="5.5" fill="var(--bg)" />
      <circle cx="70" cy="61" r="5.5" />
      <path d="M12 98h30l4 8h28l4-8h30" strokeWidth="1.4" />
    </svg>
  );
}
