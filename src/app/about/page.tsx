import type { Metadata } from 'next';
import { IS_CHINA } from '@/config/site';
import { ABOUT_CONTENT } from '@/data/regional/about';
import ChinaAboutPage from './ChinaAboutPage';
import TaiwanAboutPage from './TaiwanAboutPage';

export const metadata: Metadata = IS_CHINA
  ? {
      ...ABOUT_CONTENT.metadata,
      description: '上海硕电电子科技有限公司成立于2005年，专注于 RFID 技术研发、精密制造及行业应用。了解企业介绍、高新技术企业证书、ISO 9001质量管理体系、专利、软件著作权和 MPT17 产品检测文件。',
    }
  : ABOUT_CONTENT.metadata;

export default function AboutPage() {
  return IS_CHINA ? <ChinaAboutPage /> : <TaiwanAboutPage />;
}
