import Counter from "@/components/counter";
import ServiceForm from "@/components/forms/ser-contact";

const counter_data = [
  { number: 6800, title: '完成检测项目' },
  { number: 350, title: '服务行业客户', text: '+' },
  { number: 150, title: '年检测经验', text: '+' },
  { number: 4200, title: '长期合作单位', text: '+' },
]

const ServicesContact = () => {
  return (
    <>
      <section className="contact-section bg-lighter pb-60 rpb-40" id="contact">
        <div className="container">
          <div className="contact-section-inner p-50 br-5 bg-white">
            <div className="row">
              <div className="col-lg-7">
                <div className="contact-section-form rmb-50 wow fadeInLeft delay-0-2s">
                  <div className="section-title mb-20">
                    <h2>联系我们</h2>
                  </div>
                  {/* form start */}
                  <ServiceForm/>
                  {/* form end */}
                </div>
              </div>
              <div className="col-lg-5">
                <div className="contact-image-number bgs-cover"
                  style={{ backgroundImage: `url(/assets/images/contact/home-two.jpg)` }}>
                  <div className="contact-number">
                    <i className="fas fa-phone-alt"></i>
                    <a href="callto:+012-345-6789">+012-345-6789</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="fact-counter-color text-center">
            <div className="row">
              {counter_data.map((item, i) => (
                <div key={i} className="col-lg-3 col-sm-6">
                  <div className="success-item">
                    <span className="count-text">
                      <Counter number={item.number} text={item.text} />
                    </span>
                    <p>{item.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesContact;