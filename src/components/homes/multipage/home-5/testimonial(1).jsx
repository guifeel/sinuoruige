'use client'
import Slider from "react-slick";

const testimonial_data = {
  img: '/assets/images/testimonials/testimonial-two.jpg',
  subtitle: '客户评价',
  title: '我们的客户怎么说',
  testimonial_items: [
    {
      text: '公司提供的消防和电力检测服务非常专业，团队响应迅速，工作效率高，安全规范执行到位。',
      text_2: '每次检测都非常仔细，让我们在项目执行中非常安心。',
      author: '/assets/images/testimonials/testi-author-3.jpg',
      authorName: '张伟',
      authorTitle: '高级消防工程师'
    },
    {
      text: '消电检团队技术过硬，能够快速发现潜在风险并提供有效解决方案。',
      text_2: '合作过程中沟通顺畅，服务态度非常好。',
      author: '/assets/images/testimonials/testi-author-1.jpg',
      authorName: '李娜',
      authorTitle: '电力工程主管'
    },
    {
      text: '他们的专业性和责任心都非常突出，能够保证每一次检测和施工的安全可靠。',
      text_2: '是值得长期信赖的合作伙伴。',
      author: '/assets/images/testimonials/testi-author-2.jpg',
      authorName: '王强',
      authorTitle: '项目经理'
    },
  ]
}

const settings = {
  dots: true,
  infinite: true,
  autoplay: true,
  autoplaySpeed: 5000,
  arrows: false,
  speed: 1000,
  slidesToShow: 1,
  slidesToScroll: 1,
}

const { img, subtitle, title, testimonial_items } = testimonial_data;

const Testimonial = () => {
  return (
    <>
      <section className="testimonial-section-two py-120 rpy-100">
        <div className="container">
          <div className="testimonial-two-wrap">
            <div className="row align-items-center">
              <div className="col-md-6">
                <div className="testimonial-left-image">
                  <img src={img} alt="Testimonial" />
                </div>
              </div>
              <div className="col-md-6">
                <div className="testimonial-two-content p-55">
                  <div className="section-title mb-20">
                    <span className="sub-title">{subtitle}</span>
                    <h2>{title}</h2>
                  </div>
                  <div className="testimonial-two-active">
                    <Slider {...settings}>
                      {testimonial_items.map((item, i) => (
                        <div key={i} className="testimonial-two-item">
                          <p>{item.text}</p>
                          <i>{item.text_2}</i>
                          <div className="author-description">
                            <img src={item.author} alt="Author" />
                            <div className="designation">
                              <h5>{item.authorName}</h5>
                              <span>{item.authorTitle}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </Slider>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Testimonial;
