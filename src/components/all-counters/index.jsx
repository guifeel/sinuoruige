import FooterTwo from '@/layout/footers/footer-2';
import HeaderThree from '@/layout/headers/header-3';
import Breadcrumb from '../breadcrumb/breadcrumb';
import BackToTopCom from '../common/back-to-top-com';
import Counters from './counters';

export default function CounterMain() {
  return (
    <div className='page-wrapper'>
      <HeaderThree />
      <Breadcrumb title={'成功案例'} subtitle={'项目'} />
      <Counters />
      <FooterTwo />
      <BackToTopCom/>
    </div>
  )
}
