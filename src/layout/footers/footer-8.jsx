'use client';
import Image from 'next/image';
import Link from 'next/link';

import logo from '@/assets/images/logos/logo-white.png';
import { SocialLinksOne } from '../social-links';
import FooterContactStyle from './footer-contact-style';

const footer_contents = {
  text: '北京斯诺瑞格科技有限公司专业从事智能消防系统、智慧消防工程施工及维保检测、智能消防设备研发与制造。',
  widgets: [
    {
      title: '快捷链接',
      lists: [
        { link: '/', title: '首页' },
        { link: '/about', title: '关于我们' },
        { link: '/services', title: '服务中心' },
        { link: '/testimonial', title: '客户评价' },
        { link: '/blog', title: '公司动态' },
      ]
    },
    {
      title: '服务项目',
      lists: [
        { link: '/service-details', title: '智能消防系统' },
        { link: '/service-details', title: '智慧消防工程' },
        { link: '/service-details', title: '维保检测' },
        { link: '/service-details', title: '设备研发' },
        { link: '/service-details', title: '技术支持' },
      ]
    },
  ]
};

const { text, widgets } = footer_contents;

const FooterEight = () => {
  return (
    <footer className="main-footer footer-eight bg-black text-white pt-90">
      <div className="container">
        <div className="row">
          {/* 公司简介 */}
          <div className="col-lg-3 col-sm-6">
            <div className="footer-widget about-widget">
              <div className="footer-logo mb-25">
                <Link href="/">
                  <Image src={logo} alt="公司 Logo" />
                </Link>
              </div>
              <div className="text">{text}</div>
              <div className="social-style-two mt-30">
                <SocialLinksOne />
              </div>
            </div>
          </div>

          {/* 快捷链接 & 服务项目 */}
          {widgets.map((w, i) => (
            <div key={i} className="col-lg-3 col-sm-6">
              <div className="footer-widget link-widget ml-30 rml-0">
                <h3 className="footer-title">{w.title}</h3>
                <ul className="list-style-three">
                  {w.lists.map((list, j) => (
                    <li key={j}><Link href={list.link}>{list.title}</Link></li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          {/* 联系方式 */}
          <div className="col-lg-3 col-sm-6">
            <div className="footer-widget contact-widget">
              <h3 className="footer-title">联系方式</h3>
              <ul className="list-style-two">
                <FooterContactStyle home_8={true} />
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 版权信息 */}
      <div className="copyright-area mt-30">
        <div className="container">
          <div className="copyright-inner pt-15 text-center">
            <p>© {new Date().getFullYear()} 北京斯诺瑞格科技有限公司 版权所有</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterEight;
