import type { CSSProperties, ReactNode } from "react";
import type { MotifId } from "../content";

const C = "#f4efe4";
const S = "#a8b8a5";

const to = (transform: string) => ({ "--to": transform }) as CSSProperties;
const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

function Svg({ children }: { children: ReactNode }) {
  return <svg className="motif" viewBox="0 0 220 140" fill="none" aria-hidden="true">{children}</svg>;
}

// Animated line diagrams of what each thing does. Animation lives in globals.css.
export const motifs: Record<MotifId, ReactNode> = {
  // ecg line through scanner rings
  ge: (
    <Svg>
      <circle cx="110" cy="70" r="52" stroke={S} strokeWidth="2" />
      <circle className="spin" cx="110" cy="70" r="64" stroke={S} strokeWidth="2" strokeDasharray="4 10" />
      <path className="ecg" d="M28 70H78L92 44L108 96L120 70H192" stroke={C} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
    </Svg>
  ),
  // building blocks under scaffolding, a new one dropping in
  wtc: (
    <Svg>
      <path d="M52 16V124M168 16V124M40 16H180" stroke={S} strokeWidth="1.6" strokeDasharray="4 6" opacity="0.75" />
      <path d="M28 124H196" stroke={S} strokeWidth="2" />
      <rect x="56" y="98" width="48" height="26" fill={S} />
      <rect x="108" y="98" width="48" height="26" stroke={C} strokeWidth="2.5" />
      <rect x="66" y="70" width="48" height="26" stroke={C} strokeWidth="2.5" />
      <rect x="118" y="70" width="48" height="26" fill={C} opacity="0.85" />
      <g className="drop">
        <path d="M106 16V42" stroke={C} strokeWidth="1.8" strokeDasharray="3 4" />
        <rect x="82" y="42" width="48" height="26" fill={C} />
      </g>
      <circle className="pulse" cx="168" cy="16" r="4" fill={C} />
    </Svg>
  ),
  // embryo cell division with time-lapse ticks
  cbml: (
    <Svg>
      <circle cx="110" cy="66" r="52" stroke={C} strokeWidth="2.5" />
      <circle className="spin" cx="110" cy="66" r="62" stroke={S} strokeWidth="1.6" strokeDasharray="4 8" />
      <circle cx="88" cy="46" r="13" fill={S} />
      <circle cx="132" cy="46" r="13" stroke={C} strokeWidth="2.2" />
      <circle cx="88" cy="88" r="13" stroke={C} strokeWidth="2.2" />
      <circle cx="132" cy="88" r="13" fill={S} opacity="0.8" />
      <circle className="split-a" cx="96" cy="67" r="12" fill={C} />
      <circle className="split-b" cx="124" cy="67" r="12" fill={C} opacity="0.9" />
      <path d="M52 134H66M76 134H90M130 134H144M154 134H168" stroke={S} strokeWidth="2" />
      <path d="M100 134H120" stroke={C} strokeWidth="3" />
    </Svg>
  ),
  // growing bars with a marching trend line
  wcc: (
    <Svg>
      <path d="M26 122H200" stroke={S} strokeWidth="2" />
      <rect className="grow" x="42" y="72" width="26" height="50" fill={S} />
      <rect className="grow" style={delay(0.4)} x="84" y="48" width="26" height="74" fill={C} />
      <rect className="grow" style={delay(0.8)} x="126" y="62" width="26" height="60" fill={S} />
      <rect className="grow" style={delay(1.2)} x="168" y="30" width="26" height="92" fill={C} opacity="0.85" />
      <path className="march" d="M42 60L97 36L139 50L181 18" stroke={C} strokeWidth="3" />
    </Svg>
  ),
  // film timeline, scrubbing playhead, found frame lighting up under a magnifier
  surgf: (
    <Svg>
      <rect x="16" y="72" width="188" height="50" stroke={S} strokeWidth="2" />
      <path d="M22 79H200M22 115H200" stroke={S} strokeWidth="3" strokeDasharray="5 7" />
      <path d="M53.6 86V108M91.2 86V108M128.8 86V108M166.4 86V108" stroke={S} strokeWidth="2" />
      <rect className="found" x="132" y="86" width="31" height="22" fill={C} />
      <g className="playhead">
        <path d="M30 64V130" stroke={C} strokeWidth="2.5" />
        <path d="M24 58H36L30 67Z" fill={C} />
      </g>
      <circle cx="147" cy="30" r="17" stroke={C} strokeWidth="3" />
      <path d="M159.5 42.5L173 56" stroke={C} strokeWidth="4" strokeLinecap="round" />
    </Svg>
  ),
  // layout blocks rearranging inside dashed guides
  chameleon: (
    <Svg>
      <rect x="40" y="16" width="140" height="108" stroke={S} strokeWidth="2" strokeDasharray="5 6" />
      <path d="M110 6V16M110 124V134M30 70H40M180 70H190" stroke={S} strokeWidth="2" />
      <rect className="block" style={to("scale(1.871, 0.452)")} x="52" y="28" width="62" height="84" fill={C} />
      <rect className="block" style={to("translate(-70px, 46px) scaleX(1.174)")} x="122" y="28" width="46" height="38" fill={S} />
      <rect className="block" style={to("translateX(-8px) scaleX(1.174)")} x="122" y="74" width="46" height="38" fill={S} opacity="0.65" />
    </Svg>
  ),
  // court lines, ball arcing over the net
  pickleiq: (
    <Svg>
      <path d="M20 122H160L200 88H60Z" stroke={C} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M68 122L108 88M112 122L152 88M40 105H88M132 105H180" stroke={S} strokeWidth="2" />
      <path d="M90 122V100L130 66V88" stroke={C} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M90 111L130 77M103 111V89M117 99V77" stroke={S} strokeWidth="1.4" />
      <path className="march" d="M44 100Q110 -50 178 98" stroke={S} strokeWidth="1.8" />
      <circle className="ball" r="7" fill={C} />
    </Svg>
  ),
  // graph with a shortest path marching to a cube node
  turnbyturn: (
    <Svg>
      <path d="M22 70L62 28L104 18L146 40M22 70L62 112L104 122L146 100L165 82M62 28L62 112M62 112L104 70L146 100M104 18L104 70M104 122V70" stroke={S} strokeWidth="1.6" />
      <path className="march" d="M22 70L62 28L104 70L146 40L166 60" stroke={C} strokeWidth="3.5" />
      <g fill={S}>
        <circle cx="104" cy="18" r="5" /><circle cx="62" cy="112" r="5" />
        <circle cx="104" cy="122" r="5" /><circle cx="146" cy="100" r="5" />
      </g>
      <g fill={C}>
        <circle cx="22" cy="70" r="7" /><circle cx="62" cy="28" r="6" />
        <circle cx="104" cy="70" r="6" /><circle cx="146" cy="40" r="6" />
      </g>
      <path d="M188 45L210 57.5V82.5L188 95L166 82.5V57.5ZM166 57.5L188 70L210 57.5M188 70V95" stroke={C} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M177 51.2L199 63.8V88.8M199 51.2L177 63.8V88.8M166 70L188 82.5L210 70" stroke={S} strokeWidth="1.4" />
    </Svg>
  ),
  // database stack with a pulsing top
  madhacks: (
    <Svg>
      <g stroke={C} strokeWidth="2.5">
        <ellipse cx="110" cy="34" rx="58" ry="16" />
        <path d="M52 34V70C52 79 78 86 110 86C142 86 168 79 168 70V34" />
        <path d="M52 70V106C52 115 78 122 110 122C142 122 168 115 168 106V70" />
      </g>
      <circle className="pulse" cx="110" cy="34" r="6" fill={C} />
    </Svg>
  ),
  // layout blocks in a dashed frame with a sparkle
  adobe: (
    <Svg>
      <rect x="44" y="20" width="132" height="100" stroke={S} strokeWidth="2" strokeDasharray="5 6" />
      <rect x="58" y="34" width="62" height="26" fill={C} />
      <rect x="58" y="68" width="40" height="38" stroke={C} strokeWidth="2.5" />
      <rect x="108" y="68" width="54" height="38" fill={S} />
      <path className="pulse" d="M150 24l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill={C} />
    </Svg>
  ),
  // three signal waves
  mlx: (
    <Svg>
      <path className="wave" d="M12 44q14-22 28 0t28 0t28 0t28 0t28 0t28 0t28 0" stroke={S} strokeWidth="2.5" />
      <path className="wave" style={delay(0.5)} d="M12 76q14-30 28 0t28 0t28 0t28 0t28 0t28 0t28 0" stroke={C} strokeWidth="3" />
      <path className="wave" style={delay(1)} d="M12 108q14-18 28 0t28 0t28 0t28 0t28 0t28 0t28 0" stroke={S} strokeWidth="2.5" opacity="0.7" />
    </Svg>
  ),
};
