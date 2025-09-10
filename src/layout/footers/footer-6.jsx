'use client';
import Image from 'next/image';
import Link from 'next/link';

import Logo from '@/assets/images/logos/logo-footer-two.png';
import { SocialLinksOne } from '../social-links';
import FooterContactStyle from './footer-contact-style';

const footer_widgets = [
  {
    title: '产品',
    lists: ['首页', '功能介绍', '文档中心', '推荐计划', '价格方案']
  },
  {
    title: '服务',
    lists: ['文档服务', '许可协议', '更新日志', '开发者支持']
  },
];

const FooterSix = () => {
  return (
    <footer className="main-footer footer-six bg-lighter pt-110">
      <div className="container">
        <div className="row">
          {/* 关于公司 */}
          <div className="col-md-3 col-sm-6">
            <div className="footer-widget about-widget">
              <div className="footer-logo mb-35">
                <Link href="/" aria-label="返回首页">
                  <Image src={Logo} alt="公司 Logo" />
                </Link>
              </div>
              <div className="text">
                北京斯诺瑞格科技有限公司专业从事智能消防系统、智慧消防工程施工及维保检测、智能消防设备研发与制造。
              </div>
              <div className="social-style-two mt-30">
                <SocialLinksOne />
              </div>
            </div>
          </div>

          {/* 产品 & 服务 */}
          {footer_widgets.map((w, i) => (
            <div key={i} className="col-md-3 col-sm-6">
              <div className="footer-widget link-widget ml-50 rml-0">
                <h4 className="footer-title">{w.title}</h4>
                <ul className="list-style-two">
                  {w.lists.map((l, j) => <li key={j}><Link href="#">{l}</Link></li>)}
                </ul>
              </div>
            </div>
          ))}

          {/* 联系方式 */}
          <div className="col-md-3 col-sm-6">
            <div className="footer-widget contact-widget mr-30 rmr-0">
              <h4 className="footer-title">联系方式</h4>
              <ul className="list-style-two">
                <FooterContactStyle style_six={true} />
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 版权信息 */}
      <div className="copyright-area mt-50">
        <div className="container">
          <div className="copyright-inner justify-content-center">
            <p>© {new Date().getFullYear()} 北京斯诺瑞格科技有限公司 版权所有</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSix;
