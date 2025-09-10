'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import logo from '@/assets/images/logos/logo-footer.png';
import { blogData } from '@/data';
import { SocialLinksOne } from '../social-links';
import FooterContactStyle from './footer-contact-style';

const footer_contents = {
  text: "北京斯诺瑞格科技有限公司专业从事智能消防系统、智慧消防工程施工及维保检测、智能消防设备研发与制造。",
  widget_list: ['关于我们', '最新动态', '服务流程', '公司新闻', '联系我们']
};

const { text, widget_list } = footer_contents;

const FooterFour = () => {
  return (
    <footer className="main-footer footer-four bg-light-black text-white pt-90">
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
              <div className="text">{text}</div>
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
                {widget_list.map((l, i) => (
                  <li key={i}><Link href="#">{l}</Link></li>
                ))}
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
      <div className="copyright-area bg-blue mt-30">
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

export default FooterFour;
