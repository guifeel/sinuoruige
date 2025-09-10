import Link from 'next/link';
import React from 'react';

const about_contents = {
  subtitle: '公司消防检测、电气检测服务',
  title: '守护企业安全，从检测开始',
  about_img: '/assets/images/about/about-five.jpg',
  feature_items: [
    {
      icon: 'flaticon flaticon-fire-extinguisher', 
      title: '消防检测',
      subtitle: '提供消防报警系统、消火栓、灭火器、喷淋系统等全方位检测，确保消防安全达标。'
    },
    {
      icon: 'flaticon flaticon-electricity', 
      title: '电气检测',
      subtitle: '开展配电室、线路、用电设备的检测与评估，降低电气故障和火灾风险。'
    },
  ],
  btn_text: '了解更多服务',
}

const { subtitle, title, about_img, feature_items, btn_text } = about_contents;

const AboutSection = () => {
  return (
    <>
      <section className="about-section style-five py-120 rpy-100" id="about">
        <div className="container">
          <div className="row align-items-center justify-content-center">
            <div className="col-xl-5 col-lg-6">
              <div className="about-fiver-image rel rmb-60 wow fadeInLeft delay-0-2s">
                <img src={about_img} alt="About" />
                <img className="about-bg-circle" src="/assets/images/about/about-circle-dots.png" alt="About" />
              </div>
            </div>
            <div className="col-xl-5 col-lg-6">
              <div className="about-content pl-70 rpl-0 wow fadeInRight delay-0-2s">
                <div className="section-title mb-35">
                  <span className="sub-title">{subtitle}</span>
                  <h2>{title}</h2>
                </div>
                {feature_items.map((item, i) => (
                  <div key={i} className="feature-item">
                    <div className="icon">
                      <i className={item.icon}></i>
                    </div>
                    <div className="feature-content">
                      <h5>{item.title}</h5>
                      <p>{item.subtitle}</p>
                    </div>
                  </div>
                ))}
                <Link href={'/about'} className="theme-btn mt-10">
                   {btn_text}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutSection;