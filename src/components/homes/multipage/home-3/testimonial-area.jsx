'use client';
import Slider from "react-slick";
import Counter from "@/components/counter";

const testimonial_content = {
  subtitle: '公司消电检服务',
  title: <>为您的成功做好准备 <br />值得信赖的IT服务伙伴</>,
  counter_data: [
    {
      count: 24,
      title: '荣誉奖项',
      text: '+'
    },
    {
      count: 12,
      title: '行业经验',
      text: '年+'
    },
    {
      count: 352,
      title: '满意客户',
      text: '+'
    },
  ],
  testimonial_data: [
    {
      author: '/assets/images/testimonials/testi-author-1.jpg',
      name: '张伟',
      title: '项目负责人',
      desc: '贵公司的消电检服务帮助我们显著提升了系统稳定性，项目运行更加高效、安全。'
    },
    {
      author: '/assets/images/testimonials/testi-author-2.jpg',
      name: '李娜',
      title: '技术经理',
      desc: '专业的团队和完善的服务，让我们在日常运维中省心省力，非常值得信赖。'
    },
    {
      author: '/assets/images/testimonials/testi-author-2.jpg',
      name: '王强',
      title: '运维主管',
      desc: '从能耗监测到安全管理，整体解决方案帮助我们降低了运维成本。'
    },
  ]
}



const settings = {
  dots: false,
  infinite: true,
  autoplay: true,
  autoplaySpeed: 5000,
  rtl: true,
  arrows: false,
  speed: 1000,
  slidesToShow: 2,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 1,
      }
    }
  ]
}

const { title, subtitle, counter_data, testimonial_data } = testimonial_content;

const TestimonialArea = () => {
  return (
    <>
      <section className="testimonial-section bg-lighter pt-115 rpt-95 pb-120 rpb-100">
        <div className="container">
          <div className="section-title text-center mb-65">
            <span className="sub-title">{subtitle}</span>
            <h2>{title}</h2>
          </div>
          <div className="fact-counter-color text-center mb-30">
            <div className="row justify-content-center">
              {counter_data.map((item, i) => (
                <div key={i} className="col-lg-3 col-md-4 col-sm-6">
                  <div className="success-item wow fadeInUp delay-0-2s">
                    <span className="count-text">
                      <Counter number={item.count} text={item.text} />
                    </span>
                    <p>{item.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="testimonial-wrap slick-gap">
            <Slider {...settings}>
              {testimonial_data.map((item, i) => (
                <div key={i} className="testimonial-item">
                  <div className="author-description">
                    <img src={item.author} alt="Author" />
                    <div className="designation">
                      <h5>{item.name}</h5>
                      <span>{item.title}</span>
                    </div>
                    <i className="fas fa-quote-right"></i>
                  </div>
                  <p>{item.desc}</p>
                </div>
              ))}
            </Slider>
          </div>

        </div>
      </section>
    </>
  );
};

export default TestimonialArea;