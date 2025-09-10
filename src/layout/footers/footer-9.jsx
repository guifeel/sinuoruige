'use client';
import Link from 'next/link';
import Image from 'next/image';

import { SocialLinksOne } from '../social-links';
import logo from '@/assets/images/logos/logo-white-three.png';

const footer_contents = {
  text: '北京斯诺瑞格科技有限公司专业从事智能消防系统、智慧消防工程施工及维保检测、智能消防设备研发与制造。',
  widgets: [
    {
      title: '产品中心',
      lists: ['全部产品', '智能消防设备', '智慧消防系统', '维保检测服务', '案例展示', '技术资料']
    },
    {
      title: '资源中心',
      lists: ['帮助中心', '平台状态', '合作伙伴', '公司动态', '文档资料', '新闻通讯']
    },
  ]
};

const { text, widgets } = footer_contents;

const FooterNine = () => {
  return (
    <footer className="main-footer footer-nine pt-100 rel z-1">
      <div className="container">
        <div className="row justify-content-between">
          {/* 公司介绍 */}
          <div className="col-md-4 col-sm-6">
            <div className="footer-widget about-widget">
              <div className="footer-logo mb-30">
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

          {/* 产品中心 & 资源中心 */}
          {widgets.map((w, i) => (
            <div key={i} className="col-md-2 col-sm-6">
              <div className="footer-widget link-widget">
                <h3 className="footer-title">{w.title}</h3>
                <ul className="list-style-two">
                  {w.lists.map((list, j) => (
                    <li key={j}><a href="#">{list}</a></li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          {/* 邮件订阅 */}
          <div className="col-md-3 col-sm-6">
            <div className="footer-widget newsletter-widget">
              <h3 className="footer-title">订阅邮件</h3>
              <p>获取最新资讯和服务动态</p>
              <form action="#" method="post">
                <input type="email" name="EMAIL" placeholder="输入您的邮箱" required />
                <button value="submit"><i className="fa fa-location-arrow"></i></button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* 版权信息 */}
      <div className="copyright-area mt-50 py-15">
        <div className="container">
          <div className="copyright-inner text-center">
            <p>© {new Date().getFullYear()} 北京斯诺瑞格科技有限公司 版权所有</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterNine;
