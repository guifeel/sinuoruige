'use client';
import Image from 'next/image';
import Link from 'next/link';

import { SocialLinksOne } from '../social-links';
import logo from '@/assets/images/logos/logo-footer-three.png';

const footer_contents = {
  bg_img: '/assets/images/background/footer-bg.png',
  text: '北京斯诺瑞格科技有限公司专业从事智能消防系统、智慧消防工程施工及维保检测、智能消防设备研发与制造。',
  footer_widgets: [
    {
      title: '快捷链接',
      lists: ['首页', '价格方案', '关于我们', '服务中心']
    },
    {
      col: 'col-md-3',
      title: '服务项目',
      lists: ['技术研发', '消防工程', '数据分析', '应用开发']
    },
  ]
};

const { bg_img, footer_widgets, text } = footer_contents;

const FooterSeven = () => {
  return (
    <footer className="main-footer footer-seven bgs-cover pt-110"
      style={{ backgroundImage: `url(${bg_img})` }}>
      <div className="container">
        <div className="row justify-content-between">
          {/* 关于公司 */}
          <div className="col-md-3 col-sm-6">
            <div className="footer-widget about-widget">
              <div className="footer-logo mb-30">
                <Link href="/">
                  <Image src={logo} alt="公司 Logo" />
                </Link>
              </div>
              <div className="text">
                {text}
              </div>
              <div className="social-style-two mt-30">
                <SocialLinksOne />
              </div>
            </div>
          </div>

          {/* 快捷链接 & 服务项目 */}
          {footer_widgets.map((w, i) => (
            <div key={i} className={`col-md-2 col-sm-6 ${w.col ? w.col : ''}`}>
              <div className="footer-widget link-widget">
                <h4 className="footer-title">{w.title}</h4>
                <ul className="list-style-two">
                  {w.lists.map((l, j) => <li key={j}><Link href="#">{l}</Link></li>)}
                </ul>
              </div>
            </div>
          ))}

          {/* 地址 & 邮件订阅 */}
          <div className="col-md-4 col-sm-6">
            <div className="footer-widget newsletter-widget">
              <h4 className="footer-title">地址</h4>
              <p>北京市房山区良乡凯旋大街建设路18号-D25259</p>
              <form action="#" method="post">
                <input type="email" name="EMAIL" placeholder="输入您的邮箱" required />
                <button value="submit"><i className="fa fa-location-arrow"></i></button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* 版权信息 */}
      <div className="copyright-area mt-65 mb-35">
        <div className="container">
          <div className="copyright-inner d-flex justify-content-between flex-wrap">
            <p>© {new Date().getFullYear()} 北京斯诺瑞格科技有限公司 版权所有</p>
            <ul className="footer-menu">
              <li><Link href="#">隐私与条款</Link></li>
              <li><Link href="#">常见问题</Link></li>
              <li><Link href="#">联系我们</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSeven;
