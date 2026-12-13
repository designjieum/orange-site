import type { ServiceKey } from "@/lib/content";

/**
 * 서비스 상세 ③ 구조 도면 — 종류마다 단면·정면을 선으로 그린다.
 * 번호(1, 2, 3…)는 옆 범례의 parts 순서와 같다. 글자는 넣지 않고 치수선 라벨만 쓴다.
 */

const S = "stroke-ink";
const W = 1.5;

function Hatch({ id }: { id: string }) {
  return (
    <pattern id={id} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" className="stroke-ink/35" strokeWidth="1" />
    </pattern>
  );
}

/** 지시선 + 번호 원 */
function Callout({ n, x, y, tx, ty }: { n: number; x: number; y: number; tx: number; ty: number }) {
  return (
    <g>
      <line x1={x} y1={y} x2={tx} y2={ty} className="stroke-teal-deep" strokeWidth="1" />
      <circle cx={x} cy={y} r="2.5" className="fill-teal-deep" />
      {/* 휴대폰에서는 도면 전체가 작아지므로 번호 원만 키운다 */}
      <g className="diagram-grow">
        <circle cx={tx} cy={ty} r="11" className="fill-paper stroke-teal-deep" strokeWidth="1.25" />
        <text x={tx} y={ty} textAnchor="middle" dominantBaseline="central" className="fill-teal-deep font-mono text-[11px] font-medium">
          {n}
        </text>
      </g>
    </g>
  );
}

/** 치수선 (양 끝 눈금 + 가운데 라벨) */
function Dim({ x1, y1, x2, y2, label }: { x1: number; y1: number; x2: number; y2: number; label: string }) {
  const vertical = x1 === x2;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <g className="stroke-ink/55" strokeWidth="1">
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      {vertical ? (
        <>
          <line x1={x1 - 5} y1={y1} x2={x1 + 5} y2={y1} />
          <line x1={x2 - 5} y1={y2} x2={x2 + 5} y2={y2} />
        </>
      ) : (
        <>
          <line x1={x1} y1={y1 - 5} x2={x1} y2={y1 + 5} />
          <line x1={x2} y1={y2 - 5} x2={x2} y2={y2 + 5} />
        </>
      )}
      <g className="diagram-grow">
      <rect
        x={vertical ? mx - 9 : mx - label.length * 6.5 - 6}
        y={vertical ? my - label.length * 6.5 - 6 : my - 9}
        width={vertical ? 18 : label.length * 13 + 12}
        height={vertical ? label.length * 13 + 12 : 18}
        className="fill-paper stroke-none"
      />
      <text
        x={mx}
        y={my}
        textAnchor="middle"
        dominantBaseline="central"
        transform={vertical ? `rotate(-90 ${mx} ${my})` : undefined}
        className="fill-ink/70 stroke-none text-[12px] font-medium"
      >
        {label}
      </text>
      </g>
    </g>
  );
}

const drawings: Record<ServiceKey, React.ReactNode> = {
  channel: (
    <>
      <rect x="60" y="40" width="24" height="290" fill="url(#hatch-channel)" className={S} strokeWidth={W} />
      <rect x="84" y="86" width="12" height="188" className={`fill-ink/10 ${S}`} strokeWidth={W} />
      <path d="M96 90 H300 M96 270 H300" className={S} strokeWidth={W} fill="none" />
      <rect x="300" y="82" width="10" height="196" className="fill-teal/25 stroke-teal-deep" strokeWidth={W} />
      {[110, 165, 220].map((y) => (
        <g key={y}>
          <rect x="110" y={y} width="26" height="14" className={`fill-paper ${S}`} strokeWidth={W} />
          <line x1="138" y1={y + 7} x2="296" y2={y + 7} className="stroke-teal-deep/60" strokeWidth="1" strokeDasharray="4 5" />
        </g>
      ))}
      <path d="M124 270 V300" className={S} strokeWidth={W} />
      <rect x="96" y="300" width="60" height="26" className={`fill-paper ${S}`} strokeWidth={W} />
      <Dim x1={84} y1={60} x2={310} y2={60} label="깊이" />
      <Dim x1={350} y1={82} x2={350} y2={278} label="글자 높이" />
      <Callout n={1} x={305} y={140} tx={400} ty={130} />
      <Callout n={2} x={220} y={270} tx={250} ty={315} />
      <Callout n={3} x={136} y={172} tx={215} ty={190} />
      <Callout n={4} x={90} y={240} tx={36} ty={250} />
      <Callout n={5} x={156} y={313} tx={200} ty={340} />
    </>
  ),
  refacing: (
    <>
      <rect x="70" y="60" width="360" height="150" className={`fill-ink/5 ${S}`} strokeWidth={W} />
      {[78, 94].map((y) => (
        <line key={y} x1="88" y1={y} x2="412" y2={y} className="stroke-ink/50" strokeWidth="1" strokeDasharray="6 4" />
      ))}
      <rect x="130" y="120" width="360" height="150" className="fill-paper stroke-teal-deep" strokeWidth={W} />
      <rect x="146" y="136" width="328" height="118" className="fill-teal/15 stroke-none" />
      <path d="M250 135 L290 175" className="stroke-teal-deep" strokeWidth="1.25" />
      <path d="M280 176 L291 176 L291 165" className="stroke-teal-deep" strokeWidth="1.25" fill="none" />
      <Dim x1={130} y1={305} x2={490} y2={305} label="가로" />
      <Callout n={1} x={70} y={150} tx={30} ty={150} />
      <Callout n={2} x={490} y={200} tx={528} ty={200} />
      <Callout n={3} x={110} y={78} tx={110} ty={30} />
    </>
  ),
  galva: (
    <>
      {[120, 440].map((x) => (
        <line key={x} x1={x} y1="50" x2={x} y2="280" className="stroke-ink/50" strokeWidth="1" strokeDasharray="6 4" />
      ))}
      <rect x="60" y="80" width="440" height="170" className={`fill-paper ${S}`} strokeWidth={W} />
      <rect x="72" y="92" width="416" height="146" className="fill-ink/5 stroke-ink/60" strokeWidth="1" />
      {[110, 165, 220, 275].map((x) => (
        <rect key={x} x={x} y="125" width="40" height="64" className="fill-teal/25 stroke-teal-deep" strokeWidth={W} />
      ))}
      <rect x="340" y="150" width="120" height="18" className="fill-ink/15 stroke-none" />
      <Dim x1={60} y1={300} x2={500} y2={300} label="가로" />
      <Callout n={1} x={420} y={215} tx={530} ty={225} />
      <Callout n={2} x={130} y={125} tx={130} ty={30} />
      <Callout n={3} x={66} y={200} tx={30} ty={200} />
      <Callout n={4} x={440} y={60} tx={500} ty={40} />
    </>
  ),
  banner: (
    <>
      {[40, 520].map((x) => (
        <rect key={x} x={x - 5} y="50" width="10" height="260" className={`fill-ink/10 ${S}`} strokeWidth={W} />
      ))}
      <rect x="70" y="110" width="420" height="120" className={`fill-paper ${S}`} strokeWidth={W} />
      <rect x="92" y="126" width="376" height="88" className="fill-teal/15 stroke-none" />
      {[
        [80, 120, 45, 90],
        [480, 120, 515, 90],
        [80, 220, 45, 250],
        [480, 220, 515, 250],
      ].map(([x, y, px, py]) => (
        <g key={`${x}-${y}`}>
          <line x1={x} y1={y} x2={px} y2={py} className={S} strokeWidth="1" />
          <circle cx={x} cy={y} r="5" className={`fill-paper ${S}`} strokeWidth={W} />
        </g>
      ))}
      <Dim x1={70} y1={290} x2={490} y2={290} label="가로" />
      <Callout n={1} x={280} y={126} tx={280} ty={70} />
      <Callout n={2} x={480} y={120} tx={440} ty={70} />
      <Callout n={3} x={520} y={250} tx={548} ty={330} />
    </>
  ),
  sheet: (
    <>
      <rect x="80" y="40" width="400" height="280" className={`fill-paper ${S}`} strokeWidth={W} />
      <line x1="280" y1="40" x2="280" y2="320" className={S} strokeWidth={W} />
      {[
        [110, 300, 170, 240],
        [130, 300, 190, 240],
        [310, 140, 360, 90],
      ].map(([x1, y1, x2, y2]) => (
        <line key={`${x1}${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-ink/20" strokeWidth="1" />
      ))}
      {[110, 140, 170, 200, 230].map((x) => (
        <rect key={x} x={x} y="80" width="22" height="26" className="fill-teal/35 stroke-none" />
      ))}
      {[130, 150].map((y) => (
        <rect key={y} x="110" y={y} width={y === 130 ? 140 : 100} height="8" className="fill-ink/25 stroke-none" />
      ))}
      <rect x="310" y="170" width="140" height="110" className="fill-teal/15 stroke-teal-deep" strokeWidth="1" />
      <circle cx="350" cy="205" r="14" className="fill-paper stroke-teal-deep" strokeWidth="1" />
      <path d="M310 280 L370 225 L410 255 L450 220 V280 Z" className="fill-teal/25 stroke-none" />
      <Callout n={1} x={190} y={260} tx={190} ty={345} />
      <Callout n={2} x={175} y={80} tx={175} ty={18} />
      <Callout n={3} x={450} y={260} tx={520} ty={290} />
    </>
  ),
  pole: (
    <>
      <line x1="40" y1="310" x2="520" y2="310" className={S} strokeWidth={W} />
      <rect x="40" y="310" width="480" height="30" fill="url(#hatch-pole)" className="stroke-none" />
      <rect x="230" y="310" width="100" height="30" className="fill-ink/15 stroke-ink" strokeWidth={W} />
      <rect x="272" y="150" width="16" height="160" className={`fill-ink/10 ${S}`} strokeWidth={W} />
      <rect x="200" y="40" width="160" height="110" className={`fill-paper ${S}`} strokeWidth={W} />
      <rect x="215" y="55" width="130" height="80" className="fill-teal/15 stroke-teal-deep/60" strokeWidth="1" strokeDasharray="4 4" />
      <Dim x1={460} y1={40} x2={460} y2={310} label="높이" />
      <Callout n={1} x={360} y={70} tx={420} ty={70} />
      <Callout n={2} x={288} y={230} tx={360} ty={230} />
      <Callout n={3} x={330} y={325} tx={400} ty={345} />
      <Callout n={4} x={215} y={95} tx={150} ty={95} />
    </>
  ),
  acrylic: (
    <>
      <rect x="60" y="40" width="24" height="290" fill="url(#hatch-acrylic)" className={S} strokeWidth={W} />
      {[130, 230].map((y) => (
        <rect key={y} x="84" y={y} width="46" height="8" className={`fill-ink/15 ${S}`} strokeWidth="1" />
      ))}
      <rect x="130" y="90" width="40" height="180" className="fill-teal/25 stroke-teal-deep" strokeWidth={W} />
      <path d="M170 100 L250 140 V300 L170 270" className="fill-ink/5 stroke-none" />
      <Dim x1={84} y1={300} x2={130} y2={300} label="띄움" />
      <Callout n={1} x={170} y={180} tx={300} ty={180} />
      <Callout n={2} x={107} y={130} tx={107} ty={50} />
      <Callout n={3} x={72} y={200} tx={30} ty={220} />
    </>
  ),
  awning: (
    <>
      <rect x="60" y="30" width="24" height="300" fill="url(#hatch-awning)" className={S} strokeWidth={W} />
      <rect x="84" y="70" width="12" height="20" className={`fill-ink/15 ${S}`} strokeWidth="1" />
      <rect x="84" y="140" width="12" height="20" className={`fill-ink/15 ${S}`} strokeWidth="1" />
      <path d="M96 80 L380 180 V232 L372 226 L364 232 L356 226 L348 232" className="fill-none stroke-teal-deep" strokeWidth="2" />
      <path d="M96 80 L380 180 V232 H96 Z" className="fill-teal/10 stroke-none" />
      <line x1="96" y1="150" x2="370" y2="184" className={S} strokeWidth={W} />
      <circle cx="96" cy="150" r="4" className={`fill-paper ${S}`} strokeWidth={W} />
      <Dim x1={84} y1={290} x2={380} y2={290} label="돌출" />
      <Callout n={1} x={230} y={127} tx={230} ty={60} />
      <Callout n={2} x={250} y={169} tx={280} ty={250} />
      <Callout n={3} x={96} y={80} tx={150} ty={35} />
      <Callout n={4} x={380} y={205} tx={450} ty={205} />
    </>
  ),
  print: (
    <>
      <rect x="50" y="70" width="150" height="90" className={`fill-paper ${S}`} strokeWidth={W} />
      <circle cx="80" cy="100" r="12" className="fill-teal/40 stroke-none" />
      {[125, 140].map((y) => (
        <rect key={y} x="70" y={y} width={y === 125 ? 100 : 70} height="6" className="fill-ink/20 stroke-none" />
      ))}
      <rect x="230" y="40" width="150" height="212" className={`fill-paper ${S}`} strokeWidth={W} />
      <rect x="245" y="55" width="120" height="90" className="fill-teal/20 stroke-none" />
      <circle cx="265" cy="170" r="10" className="fill-teal/40 stroke-none" />
      {[195, 210, 225].map((y) => (
        <rect key={y} x="245" y={y} width={y === 225 ? 80 : 120} height="6" className="fill-ink/20 stroke-none" />
      ))}
      <circle cx="470" cy="95" r="52" className={`fill-paper ${S}`} strokeWidth={W} />
      <circle cx="470" cy="95" r="22" className="fill-teal/40 stroke-none" />
      <rect x="420" y="190" width="100" height="120" rx="6" className={`fill-paper ${S}`} strokeWidth={W} />
      <circle cx="445" cy="215" r="10" className="fill-teal/40 stroke-none" />
      {[240, 255].map((y) => (
        <rect key={y} x="435" y={y} width="70" height="6" className="fill-ink/20 stroke-none" />
      ))}
      <Callout n={1} x={125} y={160} tx={125} ty={205} />
      <Callout n={2} x={305} y={252} tx={305} ty={300} />
      <Callout n={3} x={522} y={95} tx={548} ty={140} />
      <Callout n={4} x={470} y={310} tx={470} ty={345} />
    </>
  ),
};

export function ServiceDiagram({ type, title }: { type: ServiceKey; title: string }) {
  return (
    <svg viewBox="0 0 560 360" role="img" aria-label={title} className="h-auto w-full overflow-visible" fill="none">
      <defs>
        <Hatch id={`hatch-${type}`} />
      </defs>
      {drawings[type]}
    </svg>
  );
}
