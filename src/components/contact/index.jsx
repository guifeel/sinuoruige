import FooterTwo from '@/layout/footers/footer-2';
import HeaderThree from '@/layout/headers/header-3';
import Breadcrumb from '../breadcrumb/breadcrumb';
import BackToTopCom from '../common/back-to-top-com';
import ContactSection from './contact-section';
import Map from './map';

const ContactMain = () => {
  return (
    <div className='page-wrapper'>
      <HeaderThree />
      <Breadcrumb title={'联系我们'} subtitle={'联系方式'} />
      <ContactSection/>
      <Map/>
      <FooterTwo />
      <BackToTopCom/>
    </div>
  );
};

export default ContactMain;