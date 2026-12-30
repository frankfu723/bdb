import Link from 'next/link';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';
import { CN_COMPANY_PROFILE as profile } from '@/data/regional/cn-company-profile';

const TITLE = 'text-[19px] font-semibold leading-snug tracking-tight text-[#0C3028] sm:text-xl';
const DETAIL = 'mt-1.5 text-sm leading-6 text-[#64736B]';

// Compact credibility cues within Manufacturing, rather than a second About hero.
export default function ChinaCompanyIntro() {
  return (
    <ul
      id="cn-company-credentials"
      aria-label="企业实力与资质"
      className="mt-7 grid divide-y divide-[#DCE5DF] border-y border-[#DCE5DF] md:mt-8 md:grid-cols-3 md:divide-x md:divide-y-0"
    >
      <li className="min-w-0 py-4 md:py-5 md:pr-6">
        <p className={TITLE}>{profile.established} 年成立</p>
        <p className={DETAIL}>RFID 研发与技术积累</p>
      </li>
      <li className="min-w-0 py-4 md:px-6 md:py-5">
        <p className={TITLE}>两地生产基地</p>
        <p className={DETAIL}>上海 · 江苏泰州</p>
      </li>
      <li className="min-w-0 py-4 md:py-5 md:pl-6">
        <Link
          href="/about#qualifications"
          aria-label="查看企业资质：高新技术企业及 ISO 9001 质量管理体系"
          className="group flex items-start justify-between gap-3 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#557D6C]"
        >
          <div className="min-w-0">
            <p className={`${TITLE} transition-colors group-hover:text-[#557D6C]`}>高新技术企业</p>
            <p className={DETAIL}>ISO 9001 · RFID 标签生产</p>
          </div>
          <ArrowUpRightIcon aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#557D6C] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
        </Link>
      </li>
    </ul>
  );
}
