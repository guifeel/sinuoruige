import FooterTwo from '@/layout/footers/footer-2';
import HeaderThree from '@/layout/headers/header-3';
import Breadcrumb from '../breadcrumb/breadcrumb';
import BackToTopCom from '../common/back-to-top-com';
import ShopArea from './shop-area';

export default function ShopMain() {
  return (
    <div className='page-wrapper'>
      <HeaderThree />
      <Breadcrumb title={'产品中心'} subtitle={'产品'} />
      <ShopArea />
      <FooterTwo />
      <BackToTopCom />
    </div>
  )
}
