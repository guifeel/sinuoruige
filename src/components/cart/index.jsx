import FooterTwo from '@/layout/footers/footer-2';
import HeaderThree from '@/layout/headers/header-3';
import Breadcrumb from '../breadcrumb/breadcrumb';
import BackToTopCom from '../common/back-to-top-com';
import CartArea from './cart-area';

const CartMain = () => {
  return (
    <div className='page-wrapper'>
      <HeaderThree />
      <Breadcrumb title={'购物车'} subtitle={'购物车'} />
      <CartArea />
      <FooterTwo />
      <BackToTopCom />
    </div>
  );
};

export default CartMain;