'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import logo from '@/assets/images/logos/logo-two.png';
import { blogData } from '@/data';
import { SocialLinksOne } from '../social-links';
import FooterContactStyle from './footer-contact-style';

const FooterFive = () => {
  return (
    <footer className="main-footer footer-five bgs-cover bg-lighter"
      style={{ backgroundImage: 'url(/assets/images/footer/footer-bg.png)' }}>

      {/* 订阅 */}
      <div className="footer-sign-up">
        <div className="container">
          <div className="footer-signup-inner bg-light-black pt-40 pb-25 px-60">
            <div className="row align-items-center justify-content-between">
              <div className="col-xl-6 col-lg-7">
                <div className="section-title text-white mb-25 rmb-35">
                  <h2>订阅获取最新消防科技资讯</h2>
                </div>
              </div>
              <div className="col-lg-5">
                <form className="sign-in-form mb-15" onSubmit={e => e.preventDefault()}>
                  <input type="email" placeholder="请输入邮箱" required />
                  <button className="theme-btn" type="submit">订阅</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          {/* 关于公司 */}
          <div className="col-lg-3 col-sm-6">
            <div className="footer-widget about-widget">
              <div className="footer-logo mb-35">
                <Link href={'/'} aria-label="返回首页">
                  <Image src={logo} alt="公司 Logo" />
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

          {/* 快捷链接 */}
          <div className="col-lg-3 col-sm-6">
            <div className="footer-widget link-widget ml-20 rml-0">
              <h4 className="footer-title">快捷链接</h4>
              <ul className="list-style-three">
                <li><Link href="#">关于我们</Link></li>
                <li><Link href="#">最新动态</Link></li>
                <li><Link href="#">服务流程</Link></li>
                <li><Link href="#">公司新闻</Link></li>
                <li><Link href="#">联系我们</Link></li>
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

          {/* 最新新闻 */}
          <div className="col-lg-3 col-sm-6">
            <div className="footer-widget news-widget">
              <h4 className="footer-title">最新新闻</h4>
              <div className="widget-news-wrap">
                {blogData.slice(0, 2).map((item, i) => (
                  <div key={i} className="widget-news-item">
                    <img src={item.img} alt="新闻" />
                    <div className="widget-news-content">
                      <h6>
                        <Link href={`/blog-details/${item.id}`}>
                          {item.title.substring(0, 35)}...
                        </Link>
                      </h6>
                      <span className="date">
                        <i className="far fa-calendar-alt"></i>
                        <Link href={`/blog-details/${item.id}`}> {item.date}</Link>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 版权信息 */}
      <div className="copyright-area bg-blue text-white mt-30">
        <div className="container">
          <div className="copyright-inner pt-15 d-flex justify-content-between align-items-center flex-wrap">
            <div className="social-style-one mb-10">
              <SocialLinksOne />
            </div>
            <p>© {new Date().getFullYear()} 北京斯诺瑞格科技有限公司 版权所有</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterFive;
