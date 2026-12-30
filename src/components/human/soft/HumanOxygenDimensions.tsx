import { IS_CHINA } from '@/config/site';
import { HUMAN_SOFT_DIMENSIONS_MM as DIMENSIONS } from '@/data/regional/products/human-soft';

const TEXT = {
  title: IS_CHINA ? '设备外形尺寸' : '設備外觀尺寸',
  single: IS_CHINA ? '1 拖 1 主机' : '1 拖 1 主機',
  dual: IS_CHINA ? '1 拖 2 主机' : '1 拖 2 主機',
  chamber: IS_CHINA ? '柔性舱体' : '柔性艙體',
  front: IS_CHINA ? '正视图' : '正視圖',
  side: IS_CHINA ? '侧视图' : '側視圖',
  end: IS_CHINA ? '端视图' : '端視圖',
};

const STROKE = '#33443D';
const DIMENSION = '#557D6C';
const BODY = '#F1F5F2';
const PANEL = '#FFFFFF';
const ACCENT = '#E5EEE9';

const BASELINE = 256;

type Bounds = {
  x: number;
  y: number;
  w: number;
  h: number;
};

type MachineDimensions = {
  width: number;
  depth: number;
  height: number;
};

// Dimension lines use the exact same numeric data that appears in the table.
// Each pair of views uses one scale, with the two machines also sharing a scale.
function HorizontalDimension({
  x, y, w, value,
}: {
  x: number; y: number; w: number; value: number;
}) {
  const lineY = y - 16;
  const right = x + w;
  return (
    <g stroke={DIMENSION} strokeWidth="1.2" fill="none">
      <path d={`M${x} ${y}V${lineY - 7} M${right} ${y}V${lineY - 7} M${x} ${lineY}H${right}`} />
      <path d={`M${x} ${lineY}l6-3m-6 3 6 3 M${right} ${lineY}l-6-3m6 3-6 3`} />
      <text x={x + w / 2} y={lineY - 7} stroke="none" fill={DIMENSION} fontSize="19" fontWeight="600" textAnchor="middle">
        {value} mm
      </text>
    </g>
  );
}

function VerticalDimension({ x, y, h, value }: { x: number; y: number; h: number; value: number }) {
  const lineX = 29;
  const bottom = y + h;
  return (
    <g stroke={DIMENSION} strokeWidth="1.2" fill="none">
      <path d={`M${x} ${y}H${lineX - 6} M${x} ${bottom}H${lineX - 6} M${lineX} ${y}V${bottom}`} />
      <path d={`M${lineX} ${y}l-3 6m3-6 3 6 M${lineX} ${bottom}l-3-6m3 6 3-6`} />
      <text transform={`translate(${lineX - 9} ${y + h / 2}) rotate(-90)`} stroke="none" fill={DIMENSION} fontSize="19" fontWeight="600" textAnchor="middle">
        {value} mm
      </text>
    </g>
  );
}

function Casters({ x, w, bottom }: { x: number; w: number; bottom: number }) {
  return (
    <g stroke={STROKE} strokeWidth="1.4" fill={PANEL}>
      {[x + w * 0.15, x + w * 0.85].map((cx) => (
        <g key={cx}>
          <rect x={cx - 4} y={bottom - 14} width="8" height="6" rx="1" />
          <circle cx={cx} cy={bottom - 5} r="5" />
          <circle cx={cx} cy={bottom - 5} r="1.5" fill={STROKE} />
        </g>
      ))}
    </g>
  );
}

function MachineFront({ x, y, w, h }: Bounds) {
  const bodyH = h - 14;
  const seam = y + bodyH * 0.24;
  const buttonX = x + w * 0.23;
  const screenBottom = y + 9 + bodyH * 0.10;
  return (
    <g stroke={STROKE} strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
      <rect x={x} y={y} width={w} height={bodyH} rx="5" fill={BODY} />
      <path d={`M${x + 7} ${y + 2}V${y + bodyH - 2} M${x + w - 7} ${y + 2}V${y + bodyH - 2} M${x} ${seam}H${x + w}`} fill="none" />
      <rect x={x + w * 0.23} y={y + 9} width={w * 0.54} height={bodyH * 0.10} rx="2" fill={STROKE} />
      <rect x={x + w * 0.29} y={y + 13} width={w * 0.42} height={bodyH * 0.10 - 8} rx="1" fill={ACCENT} stroke="none" />
      {/* Red and green controls are vertically aligned below the display. */}
      <rect x={buttonX} y={screenBottom + 3} width="7" height="4" rx="1" fill="#AD4747" strokeWidth="0.8" />
      <circle cx={buttonX + 3.5} cy={screenBottom + 11} r="2.5" fill="#80A88A" strokeWidth="0.8" />
      <Casters x={x} w={w} bottom={y + h} />
    </g>
  );
}

function MachineSide({ x, y, w, h }: Bounds) {
  const bottom = y + h - 14;
  const slopeWidth = w - 23;
  const slopeRise = h * 0.22;
  const consoleLength = Math.hypot(slopeWidth, slopeRise);
  const consoleAngle = Math.atan2(slopeRise, slopeWidth) * 180 / Math.PI;
  // Sloped control console and side ventilation match the existing product views.
  return (
    <g stroke={STROKE} strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
      <path
        d={`M${x + 7} ${y} H${x + 17} L${x + w - 6} ${y + h * 0.22} Q${x + w} ${y + h * 0.24} ${x + w} ${y + h * 0.27} V${bottom - 4} Q${x + w} ${bottom} ${x + w - 5} ${bottom} H${x + 5} Q${x} ${bottom} ${x} ${bottom - 5} V${y + 10} Q${x} ${y} ${x + 7} ${y}Z`}
        fill={BODY}
      />
      {/* Show the sloping control panel in shallow projection, as in the product side photo. */}
      <path d={`M${x + 5} ${y + 15} L${x + w - 5} ${y + h * 0.30}`} fill="none" />
      <g transform={`translate(${x + 17} ${y}) rotate(${consoleAngle})`} strokeWidth="0.8">
        <rect x={consoleLength * 0.15} y="3" width={consoleLength * 0.44} height="8.5" rx="1.4" fill={STROKE} />
        <rect x={consoleLength * 0.19} y="5" width={consoleLength * 0.36} height="4.5" rx="0.6" fill={ACCENT} stroke="none" />
        <rect x={consoleLength * 0.65} y="5" width="6.5" height="4" rx="0.7" fill="#AD4747" />
        <circle cx={consoleLength * 0.81} cy="7" r="2.5" fill="#80A88A" />
      </g>
      <g stroke={STROKE} strokeWidth="1.1" opacity="0.85">
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M${x + w * 0.17} ${y + h * 0.31 + i * h * 0.021}h${w * 0.23}m4 0h${w * 0.23}m4 0h${w * 0.14}`} />
        ))}
        {Array.from({ length: 3 }, (_, i) => (
          <path key={i} d={`M${x + w * 0.17} ${y + h * 0.61 + i * h * 0.021}h${w * 0.23}m4 0h${w * 0.23}m4 0h${w * 0.14}`} />
        ))}
      </g>
      <Casters x={x} w={w} bottom={y + h} />
    </g>
  );
}

function MachineDrawing({ dimensions, title }: { dimensions: MachineDimensions; title: string }) {
  const scale = 0.23;
  const h = dimensions.height * scale;
  const y = BASELINE - h;
  const front = { x: 58, y, w: dimensions.width * scale, h };
  const side = { x: 229, y, w: dimensions.depth * scale, h };

  return (
    <svg viewBox="0 0 400 300" role="img"
      aria-label={`${title}: W ${dimensions.width} × D ${dimensions.depth} × H ${dimensions.height} mm`}
      className="mx-auto block h-auto w-full max-w-[420px]"
    >
      <MachineFront {...front} />
      <MachineSide {...side} />
      <HorizontalDimension {...front} value={dimensions.width} />
      <HorizontalDimension {...side} value={dimensions.depth} />
      <VerticalDimension {...front} value={dimensions.height} />
      <g fill={DIMENSION} fontSize="15" fontWeight="500" textAnchor="middle">
        <text x={front.x + front.w / 2} y="281">{TEXT.front}</text>
        <text x={side.x + side.w / 2} y="281">{TEXT.side}</text>
      </g>
    </svg>
  );
}

function ChamberSide({ x, y, w, h }: Bounds) {
  const bottom = y + h;
  return (
    <g stroke={STROKE} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path
        d={`M${x + w * 0.14} ${bottom} C${x + w * 0.05} ${bottom} ${x} ${bottom - 12} ${x} ${y + h * 0.72} L${x} ${y + h * 0.34} C${x} ${y + h * 0.12} ${x + w * 0.16} ${y} ${x + w * 0.34} ${y} C${x + w * 0.68} ${y} ${x + w * 0.94} ${y + h * 0.43} ${x + w} ${y + h * 0.76} C${x + w} ${bottom - 13} ${x + w * 0.94} ${bottom} ${x + w * 0.83} ${bottom} Z`}
        fill={BODY}
      />
      <path d={`M${x + w * 0.34} ${y + 1} C${x + w * 0.65} ${y + h * 0.045} ${x + w * 0.91} ${y + h * 0.46} ${x + w * 0.98} ${y + h * 0.78}`} fill="none" strokeWidth="2.15" />
      <path d={`M${x + w * 0.12} ${y + h * 0.09} C${x + w * 0.42} ${y + h * 0.08} ${x + w * 0.88} ${y + h * 0.53} ${x + w * 0.91} ${bottom - 7}`} fill="none" stroke="#A6B9AE" strokeWidth="1.25" />
      <circle cx={x + w * 0.18} cy={y + h * 0.42} r={w * 0.085} fill={PANEL} />
      <circle cx={x + w * 0.18} cy={y + h * 0.42} r={w * 0.068} fill={ACCENT} />
      <circle cx={x + w * 0.38} cy={y + h * 0.59} r={w * 0.102} fill={PANEL} />
      <circle cx={x + w * 0.38} cy={y + h * 0.59} r={w * 0.085} fill={ACCENT} />
    </g>
  );
}

function ChamberEnd({ x, y, w, h }: Bounds) {
  const bottom = y + h;
  const mid = x + w / 2;
  // A simplified width/elevation envelope, without unverified fittings.
  return (
    <g stroke={STROKE} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x + 13} ${bottom} Q${x} ${bottom} ${x} ${bottom - 18} V${y + h * 0.35} C${x} ${y + h * 0.10} ${x + w * 0.18} ${y} ${mid} ${y} C${x + w * 0.82} ${y} ${x + w} ${y + h * 0.10} ${x + w} ${y + h * 0.35} V${bottom - 18} Q${x + w} ${bottom} ${x + w - 13} ${bottom}Z`} fill={BODY} />
      <path d={`M${mid} ${y + 3} V${bottom - 12}`} fill="none" stroke="#A6B9AE" strokeWidth="1.3" />
    </g>
  );
}

function ChamberDrawing() {
  const dims = DIMENSIONS.chamber;
  const scale = 0.108;
  const h = dims.height * scale;
  const y = BASELINE - h;
  const side = { x: 53, y, w: dims.length * scale, h };
  const end = { x: 272, y, w: dims.width * scale, h };

  return (
    <svg viewBox="0 0 400 300" role="img"
      aria-label={`${TEXT.chamber}: L ${dims.length} × W ${dims.width} × H ${dims.height} mm`}
      className="mx-auto block h-auto w-full max-w-[420px]"
    >
      <ChamberSide {...side} />
      <ChamberEnd {...end} />
      <HorizontalDimension {...side} value={dims.length} />
      <HorizontalDimension {...end} value={dims.width} />
      <VerticalDimension {...side} value={dims.height} />
      <g fill={DIMENSION} fontSize="15" fontWeight="500" textAnchor="middle">
        <text x={side.x + side.w / 2} y="281">{TEXT.side}</text>
        <text x={end.x + end.w / 2} y="281">{TEXT.end}</text>
      </g>
    </svg>
  );
}

export default function HumanOxygenDimensions() {
  return (
    <section className="overflow-hidden rounded-xl border border-[#DCE5DF] bg-white px-4 py-5 sm:px-6 sm:py-6">
      <h3 className="text-base font-semibold leading-6 text-[#0C3028] sm:text-lg">{TEXT.title}</h3>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <figure className="min-w-0 rounded-lg border border-[#E1E8E3] bg-white px-2 py-3 sm:px-3 sm:py-4">
          <figcaption className="text-center text-sm font-semibold text-[#0C3028]">{TEXT.single}</figcaption>
          <MachineDrawing dimensions={DIMENSIONS.single} title={TEXT.single} />
        </figure>
        <figure className="min-w-0 rounded-lg border border-[#E1E8E3] bg-white px-2 py-3 sm:px-3 sm:py-4">
          <figcaption className="text-center text-sm font-semibold text-[#0C3028]">{TEXT.dual}</figcaption>
          <MachineDrawing dimensions={DIMENSIONS.dual} title={TEXT.dual} />
        </figure>
        <figure className="min-w-0 rounded-lg border border-[#E1E8E3] bg-white px-2 py-3 sm:col-span-2 sm:px-3 sm:py-4 lg:col-span-1">
          <figcaption className="text-center text-sm font-semibold text-[#0C3028]">{TEXT.chamber}</figcaption>
          <ChamberDrawing />
        </figure>
      </div>
    </section>
  );
}
