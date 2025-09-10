'use client';
import Link from "next/link";
import Image from "next/image";
import { SocialLinksOne } from "../social-links";
import logo from '@/assets/images/logos/logo.png';

const footerContent = {
  bgImg: '/assets/images/footer/footer-bg-map.png',
  description: "北京斯诺瑞格科技有限公司专业从事智能消防系统、智慧消防工程施工及维保检测、智能消防设备研发与制造。",
  contactInfo: [
    { icon: 'fas fa-phone-alt', label: '电话联系', link: 'tel:+01012345678', text: '+010-85295536' },
    { icon: 'fas fa-envelope', label: '邮箱联系', link: 'mailto:13501002568@163.com', text: '13501002568@163.com' },
    { icon: 'fas fa-clock', label: '办公时间', text: '周一-周日 24H' },
  ],
  linksSections: [
    { col: '2', title: '快捷链接', links: ['首页', '解决方案', '产品中心', '公司动态', '联系我们'] },
    { col: '3', title: '探索更多', links: ['我们的团队', '服务项目', '客户评价', '案例分析', '解决方案'] },
  ]
};

const FooterTwo = () => {
  const { bgImg, description, contactInfo, linksSections } = footerContent;

  return (
    <footer className="main-footer footer-two bgs-cover text-white" style={{ backgroundImage: `url(${bgImg})` }} role="contentinfo">
      <div className="container">
        {/* 联系信息 */}
        <div className="footer-top pt-75">
          <ul className="contact-info">
            {contactInfo.map((info, i) => (
              <li key={i}>
                <i className={info.icon} aria-hidden="true"></i>
                <div className="content">
                  <span>{info.label}</span>
                  {info.link ? <h5><a href={info.link}>{info.text}</a></h5> : <h5>{info.text}</h5>}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer 小部件 */}
        <div className="footer-widget-area pt-85 pb-20">
          <div className="row">
            {/* 关于公司 */}
            <div className="col-lg-3 col-sm-6">
              <div className="footer-widget about-widget">
                <div className="footer-logo mb-35">
                  <Link href="/" aria-label="返回首页">
                    <Image src={logo} alt="公司 Logo" />
                  </Link>
                </div>
                <p>{description}</p>
                <ul className="contact-info mt-20">
                  <li>
                    <i className="fas fa-map-marker-alt" aria-hidden="true"></i>
                    <span>北京市房山区良乡凯旋大街建设路18号-D25259</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* 链接区域 */}
            {linksSections.map((section, i) => (
              <div key={i} className={`col-lg-${section.col} col-6`}>
                <div className="footer-widget link-widget ml-20 rml-0">
                  <h4 className="footer-title">{section.title}</h4>
                  <ul className="list-style-two">
                    {section.links.map((link, j) => (
                      <li key={j}><Link href="#">{link}</Link></li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}

            {/* 邮件订阅 */}
            <div className="col-lg-4 col-sm-6">
              <div className="footer-widget newsletter-widget">
                <h4 className="footer-title">订阅邮件</h4>
                <p>获取最新资讯和服务动态</p>
                <form onSubmit={e => e.preventDefault()}>
                  <input type="email" name="EMAIL" placeholder="您的邮箱" required aria-label="输入您的邮箱地址" />
                  <button type="submit" aria-label="提交邮箱">
                    <i className="fa fa-location-arrow" aria-hidden="true"></i>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 版权信息 */}
      <div className="copyright-area">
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

export default FooterTwo;
