'use client';
import React, { useState } from 'react';
import Slider from 'react-slick';

const testimonial_contents = {
  subtitle: '客户评价',
  title: <>2356+ 客户评价 <br />关于我们的服务</>,
  testimonial_items: [
    {
      desc: '公司的消防和电力检测服务非常专业，团队响应迅速，每次检测都保证安全规范执行到位。',
      name: '张伟',
      title: '高级消防工程师'
    },
    {
      desc: '消电检团队技术过硬，能够快速发现潜在风险并提供有效解决方案，服务态度非常好。',
      name: '李娜',
      title: '电力工程主管'
    },
    {
      desc: '他们的专业性和责任心都非常突出，保证每一次检测和施工的安全可靠，是值得信赖的合作伙伴。',
      name: '王强',
      title: '项目经理'
    },
  ],
  testimonial_thumbs: [
    { img: '/assets/images/testimonials/testi-author-1.jpg' },
    { img: '/assets/images/testimonials/testi-author-2.jpg' },
    { img: '/assets/images/testimonials/testi-author-3.jpg' },
  ]
}

const { subtitle, title, testimonial_items, testimonial_thumbs } = testimonial_contents;

const settings = {
  dots: false,
  infinite: false,
  autoplay: false,
  fade: true,
  autoplaySpeed: 3000,
  arrows: false,
  speed: 100,
  slidesToShow: 1,
  slidesToScroll: 1,
};
const settingTwo = {
  dots: false,
  infinite: false,
  autoplay: false,
  autoplaySpeed: 3000,
  arrows: false,
  speed: 100,
  slidesToShow: 3,
  slidesToScroll: 1,
  focusOnSelect: true,
};

const Testimonial = () => {
  const [nav1, setNav1] = useState();
  const [nav2, setNav2] = useState();
  return (
    <>
      <section className="testimonial-section-three py-120 rpy-100" id="testimonial">
        <div className="container">
          <div className="testimonial-three-wrap bg-lighter">
            <div className="row align-items-center">
              <div className="col-md-6">
                <div className="testimonial-three-content text-center p-55 wow fadeInLeft delay-0-2s">
                  <div className="section-title mb-25">
                    <span className="sub-title">{subtitle}</span>
                    <h2>{title}</h2>
                  </div>
                  <div className="testimonial-three-active">
                    <Slider {...settings} asNavFor={nav2} ref={(slider) => setNav1(slider)} >
                      {testimonial_items.map((item, i) => (
                        <div key={i} className="testimonial-three-item">
                          <p>{item.desc}</p>
                          <div className="designation">
                            <h5>{item.name}</h5>
                            <span>{item.title}</span>
                          </div>
                        </div>
                      ))}
                    </Slider>
                  </div>

                  <div className="testimonial-three-thumbs">
                    <Slider {...settingTwo} asNavFor={nav1} ref={(slider) => setNav2(slider)}>
                      {testimonial_thumbs.map((img, i) => (
                        <img key={i} src={img.img} alt="Author" />
                      ))}
                    </Slider>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="testimonial-left-image wow fadeInRight delay-0-2s">
                  <img className="w-100" src="/assets/images/testimonials/testimonial-three.jpg" alt="Testimonial" />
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
