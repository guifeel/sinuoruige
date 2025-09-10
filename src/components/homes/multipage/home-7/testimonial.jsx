'use client'
import Slider from "react-slick";

const settings = {
  dots: true,
  infinite: true,
  autoplay: true,
  autoplaySpeed: 5000,
  arrows: false,
  speed: 1000,
  slidesToShow: 3,
  slidesToScroll: 2,
  responsive: [
    {
      breakpoint: 991,
      settings: { slidesToShow: 2 }
    },
    {
      breakpoint: 600,
      settings: { slidesToShow: 1 }
    }
  ]
}

const Testimonial = ({ test_p_4 }) => {
  const testimonial_contents = {
    subtitle: `${test_p_4 ? '' : '07'} 客户评价`,
    title: '看看我们的客户怎么说',
    testimonial_items: [
      {
        desc: '公司的消防检测非常专业，每次现场检查都严格按照规范操作，让我们安心。',
        img: '/assets/images/testimonials/testi-four-author-1.png',
        name: '张伟',
        title: '高级消防工程师'
      },
      {
        desc: '电力工程团队响应迅速，问题排查到位，提供的解决方案非常实用。',
        img: '/assets/images/testimonials/testi-four-author-2.png',
        name: '李娜',
        title: '电力工程主管'
      },
      {
        desc: '消电检团队技术过硬，服务态度好，能够及时发现潜在风险并解决。',
        img: '/assets/images/testimonials/testi-four-author-3.png',
        name: '王强',
        title: '项目经理'
      },
      {
        desc: '专业性和责任心都很强，每一次检测和施工都安全可靠，值得信赖。',
        img: '/assets/images/testimonials/testi-four-author-2.png',
        name: '刘芳',
        title: '消防工程师'
      },
    ]
  }

  const { subtitle, title, testimonial_items } = testimonial_contents;

  return (
    <>
      <section className="testimonial-four pt-150 rpt-100" id="testimonial">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6 col-md-9">
              <div className="section-title text-center mb-60">
                <span className="sub-title">{subtitle}</span>
                <h2>{title}</h2>
              </div>
            </div>
          </div>
          <div className="testimonial-four-active slick-gap">
            <Slider {...settings}>
              {testimonial_items.map((item, i) => (
                <div key={i} className="testimonial-four-item">
                  <div className="testimonial-four-content">
                    <p>{item.desc}</p>
                  </div>
                  <div className="testimonial-four-author">
                    <img src={item.img} alt="Testimonial Author" />
                    <div className="testimonial-four-author-designation">
                      <h4>{item.name}</h4>
                      <span>{item.title}</span>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </section>
    </>
  );
};

export default Testimonial;
