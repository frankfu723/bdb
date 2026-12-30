import { IS_CHINA } from '@/config/site';
import { PET_OXY_DIMENSIONS_MM as DIMENSIONS } from '@/data/regional/products/pet-oxy';

const TEXT = {
  title: IS_CHINA ? '设备外形尺寸' : '設備外觀尺寸',
  side: IS_CHINA ? '侧视图' : '側視圖',
  front: IS_CHINA ? '正视图' : '正視圖',
  note: IS_CHINA
    ? '尺寸示意图，非工程施工图。'
    : '尺寸示意圖，非工程施工圖。',
};

const STROKE = '#33443D';
const DIMENSION = '#557D6C';
const BODY = '#F1F5F2';
const PANEL = '#FFFFFF';

// The two orthographic silhouettes share an approximate scale and baseline.
// The dimension labels are drawn from the same data as the specification table.
function SideView() {
  return (
    <svg
      viewBox="0 0 360 380"
      role="img"
      aria-label={`${TEXT.side}: ${DIMENSIONS.length} × ${DIMENSIONS.height} mm`}
      className="mx-auto block h-auto w-full max-w-[360px]"
    >
      <g stroke={STROKE} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
        {/* Cabinet, door frame, top and base */}
        <rect x="111" y="64" width="198" height="245" rx="3" fill={BODY} />
        <path d="M111 72H309M111 178H309M111 301H309M171 72V178" fill="none" />
        <path d="M104 64H111V309H104ZM100 70H104V301H100Z" fill={PANEL} />
        <path d="M309 68H317V75H309M309 158H322V173H309" fill={PANEL} />
        <path d="M306 64V42H311V69H306" fill={PANEL} />
        <path d="M98 113H111M98 162H111M99 226H111" strokeWidth="4" />
        <rect x="124" y="83" width="33" height="75" rx="5" fill={PANEL} />
        {/* Control screen and status buttons */}
        <rect x="211" y="122" width="57" height="31" rx="1.5" fill={PANEL} />
        <rect x="218" y="128" width="43" height="19" rx="1" fill="#DCE5DF" />
        <circle cx="224" cy="158" r="1.7" fill={STROKE} />
        <circle cx="255" cy="158" r="1.7" fill={STROKE} />
        {/* Lower cabinet access panels */}
        <rect x="130" y="195" width="64" height="86" rx="5" fill={PANEL} />
        <rect x="203" y="195" width="64" height="86" rx="5" fill={PANEL} />
        <path d="M111 309H309V314H111Z" fill={PANEL} />
        {/* Caster and leveling-foot assemblies */}
        <path d="M124 314V322H143V314M277 314V322H296V314" fill={PANEL} />
        <circle cx="135" cy="328" r="6" fill={PANEL} />
        <circle cx="285" cy="328" r="6" fill={PANEL} />
        <path d="M153 314V330M147 333H159M267 314V330M261 333H273" fill="none" />
      </g>

      {/* Overall length: the full span of the equipment envelope */}
      <g stroke={DIMENSION} strokeWidth="1.25" fill="none">
        <path d="M98 104V22M322 158V22M98 30H322" />
        <path d="M98 30l7-4m-7 4 7 4M322 30l-7-4m7 4-7 4" />
        {/* Overall height */}
        <path d="M306 42H41M135 334H41M49 42V334" />
        <path d="M49 42l-4 7m4-7 4 7M49 334l-4-7m4 7 4-7" />
      </g>
      <g fill={DIMENSION} fontSize="20" fontWeight="600" textAnchor="middle">
        <rect x="157" y="12" width="106" height="23" rx="3" fill="white" />
        <text x="210" y="29">{DIMENSIONS.length} mm</text>
        <g transform="translate(49 188) rotate(-90)">
          <rect x="-56" y="-15" width="112" height="28" rx="3" fill="white" />
          <text x="0" y="7">{DIMENSIONS.height} mm</text>
        </g>
      </g>
    </svg>
  );
}

function FrontView() {
  return (
    <svg
      viewBox="0 0 280 380"
      role="img"
      aria-label={`${TEXT.front}: ${DIMENSIONS.width} × ${DIMENSIONS.height} mm`}
      className="mx-auto block h-auto w-full max-w-[280px]"
    >
      <g stroke={STROKE} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
        {/* Upper and lower independently operated chamber doors */}
        <rect x="74" y="64" width="132" height="245" rx="7" fill={BODY} />
        <rect x="77" y="69" width="126" height="108" rx="6" fill={PANEL} />
        <rect x="77" y="186" width="126" height="118" rx="6" fill={PANEL} />
        <rect x="95" y="88" width="88" height="69" rx="5" fill="#E5EEE9" />
        <rect x="95" y="204" width="88" height="82" rx="5" fill="#E5EEE9" />
        {/* Door hardware, handles and top fittings */}
        <path d="M74 85H69V102H74M74 151H69V168H74M74 201H69V218H74M74 278H69V295H74" fill={PANEL} />
        <path d="M206 109H211V126H206M206 234H211V252H206" fill={PANEL} />
        <path d="M125 172H158M125 181H158M125 298H158" strokeWidth="2.4" />
        <path d="M79 64V42H83V64M87 64V48H90V64" fill={PANEL} />
        <path d="M74 309H206V314H74Z" fill={PANEL} />
        <path d="M81 314V322H96V314M182 314V322H197V314" fill={PANEL} />
        <circle cx="88" cy="328" r="6" fill={PANEL} />
        <circle cx="189" cy="328" r="6" fill={PANEL} />
      </g>

      {/* Overall width */}
      <g stroke={DIMENSION} strokeWidth="1.25" fill="none">
        <path d="M69 85V22M211 109V22M69 30H211" />
        <path d="M69 30l7-4m-7 4 7 4M211 30l-7-4m7 4-7 4" />
      </g>
      <g fill={DIMENSION} fontSize="20" fontWeight="600" textAnchor="middle">
        <rect x="93" y="12" width="94" height="23" rx="3" fill="white" />
        <text x="140" y="29">{DIMENSIONS.width} mm</text>
      </g>
    </svg>
  );
}

export default function PetOxygenDimensions() {
  return (
    <figure className="overflow-hidden rounded-xl border border-[#DCE5DF] bg-white px-4 py-5 sm:px-6 sm:py-6">
      <h3 className="text-base font-semibold leading-6 text-[#0C3028] sm:text-lg">
        {TEXT.title}
      </h3>

      <div className="mx-auto mt-4 grid max-w-[720px] grid-cols-1 items-start justify-center gap-3 sm:grid-cols-[360fr_280fr] sm:gap-8">
        <div className="min-w-0 text-center">
          <SideView />
          <p className="-mt-3 text-sm font-medium text-[#64736B]">{TEXT.side}</p>
        </div>
        <div className="min-w-0 text-center">
          <FrontView />
          <p className="-mt-3 text-sm font-medium text-[#64736B]">{TEXT.front}</p>
        </div>
      </div>

      <figcaption className="mt-5 text-center text-xs leading-5 text-[#64736B]">
        {TEXT.note}
      </figcaption>
    </figure>
  );
}
