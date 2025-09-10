import FooterTwo from '@/layout/footers/footer-2';
import HeaderThree from '@/layout/headers/header-3';
import Breadcrumb from '../breadcrumb/breadcrumb';
import BackToTopCom from '../common/back-to-top-com';
import CheckoutArea from './checkout-area';
import CouponArea from './coupon-area';


const CheckoutMain = () => {
  return (
    <>
      <div className='page-wrapper'>
        <HeaderThree />
        <Breadcrumb title={'结算'} subtitle={'结算'} />
        <CouponArea />
        <CheckoutArea />
        <FooterTwo />
        <BackToTopCom />
      </div>
    </>
  );
};

export default CheckoutMain;