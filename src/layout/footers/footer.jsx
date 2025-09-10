'use client';
import Link from 'next/link';
import Image from 'next/image';

import logo from '@/assets/images/logos/logo.png';
import FooterContactStyle from './footer-contact-style';
import { SocialLinksOne } from '../social-links';

const footer_content = {
  bg_img: '/assets/images/footer/footer-bg-dots.png',
  text: "北京斯诺瑞格科技有限公司专业从事智能消防系统,智能消防工程施工维保检测,智慧消防,智慧消防控制,智能消防设备,智慧家庭安全,消防物联网,智能消防解决方案提供商,智能消防设备研发和制造!",
  widget_lists: ['主页', '解决方案', '产品中心', '公司动态']
};

const { bg_img, text, widget_lists } = footer_content;

const Footer = () => {
  return (
    <footer className="main-footer footer-one text-white">
      <div className="footer-widget-area bgs-cover pt-100 pb-50"
        style={{ backgroundImage: `url(${bg_img})` }}>
        <div className="container">
          <div className="row">
            {/* 关于公司 */}
            <div className="col-lg-3 col-sm-6">
              <div className="footer-widget about-widget">
                <div className="footer-logo mb-35">
                  <Link href="/">
                    <Image src={logo} alt="logo" />
                  </Link>
                </div>
                <div className="text">{text}</div>
              </div>
            </div>

            {/* 快捷链接 */}
            <div className="col-lg-2 col-sm-6">
              <div className="footer-widget link-widget ml-20 rml-0">
                <h4 className="footer-title">快捷链接</h4>
                <ul className="list-style-two">
                  {widget_lists.map((l, i) => l && <li key={i}><Link href="#">{l}</Link></li>)}
                </ul>
              </div>
            </div>

            {/* 联系方式 */}
            <div className="col-lg-3 col-sm-6">
              <div className="footer-widget contact-widget mr-30 rmr-0">
                <h4 className="footer-title">联系方式</h4>
                <ul className="list-style-two">
                  <FooterContactStyle />
                </ul>
              </div>
            </div>

            {/* 订阅邮件 */}
            <div className="col-lg-4 col-sm-6">
              <div className="footer-widget newsletter-widget">
                <h4 className="footer-title">订阅邮件</h4>
                <p>订阅我们的新闻与服务更新</p>
                <form onSubmit={e => e.preventDefault()}>
                  <input type="email" name="EMAIL" placeholder="输入您的邮箱" required />
                  <button type="submit"><i className="fa fa-location-arrow"></i></button>
                </form>
                <div className="social-style-one mt-20">
                  <SocialLinksOne />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* copyright */}
      <div className="copyright-area bg-blue">
        <div className="container">
          <div className="copyright-inner pt-15 d-flex flex-column gap-1">
            <div>Copyright © {new Date().getFullYear()} 北京斯诺瑞格科技有限公司</div>
            <div>公司地址：北京市房山区良乡凯旋大街建设路18号-D25259</div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
