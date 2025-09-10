import React from 'react';
import ContactForm from '../forms/contact-form';

const ContactSection = () => {
  return (
    <section className="contact-page py-120 rpy-100">
      <div className="container">
        {/* 联系信息区域 */}
        <div className="contact-info-area mb-80">
          <div className="contact-info-item">
            <i className="far fa-map"></i>
            <p>北京市房山区良乡凯旋大街建设路18号-D25259</p>
          </div>
          <div className="contact-info-item">
            <i className="far fa-envelope"></i>
            <p><a href="mailto:13501002568@163.com">13501002568@163.com</a> <br /><a href="#">http://101.132.146.238/user/login</a></p>
          </div>
          <div className="contact-info-item">
            <i className="fas fa-phone-alt"></i>
            <p><a href="callto:+010-85295536">+010-85295536</a> <br /><a href="callto:+010-85295536">+010-85295536</a></p>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-4">
            <div className="contact-form-left bgs-cover h-100"
              style={{ backgroundImage: `url(/assets/images/contact/contact-page.jpg)` }}>
              <h2>给我们留言</h2>
              <p>如果您有消防工程、电气检测或电力施工相关需求，请填写下面表单联系我们。</p>
            </div>
          </div>
          <div className="col-lg-8">
            <div className="contact-form ml-40 rml-0 rmt-55">
              <h3 className="comment-title mb-35">发送消息</h3>
              <p>请留下您的联系方式和需求，我们会尽快与您联系。</p>
              {/* 表单开始 */}
              <ContactForm />
              {/* 表单结束 */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
