import FooterTwo from '@/layout/footers/footer-2';
import HeaderThree from '@/layout/headers/header-3';
import Breadcrumb from '../../breadcrumb/breadcrumb';
import BackToTopCom from '../../common/back-to-top-com';
import PortfolioTwoItems from './portfolio-2-items';

export default function PortfolioTwoMain() {
  return (
    <div className='page-wrapper'>
      <HeaderThree />
      <Breadcrumb title={'案例展示'} subtitle={'案例展示'} />
      <PortfolioTwoItems />
      <FooterTwo />
      <BackToTopCom />
    </div>
  )
}
