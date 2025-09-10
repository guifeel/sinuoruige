import Link from 'next/link';
import Counter from '../../../counter';

const fact_counter_contents = {
  bg_img: '/assets/images/counter/counter-bg-section.jpg',
  subtitle: "公司实力",
  title: "专业消防与电气检测，保障企业安全",
  desc: "我们致力于消防设施检测、电气系统安全评估与隐患排查，凭借多年经验和专业团队，为企事业单位提供权威、可靠的安全保障。",
  btn_text: '了解更多',
  counter_data:  [
    { number: 6800, title: '完成检测项目' },
    { number: 350, title: '服务行业客户', text: '+' },
    { number: 15, title: '年检测经验', text: '+' },
    { number: 4200, title: '长期合作单位', text: '+' },
  ]
}


const { bg_img, subtitle, title, desc, btn_text, counter_data } = fact_counter_contents;

export default function FactCounter({ counter_4 }) {
  return (
    <>
      <section className={`fact-counter-section rel z-1 ${counter_4 ? 'pt-120 rpt-100 pb-120 rpb-70' : ''}`}>
        <div className="container">
          <div className="fact-counter-inner br-5 text-white" style={{ backgroundImage: `url(${bg_img})` }}>
            <div className="row align-items-center">
              <div className="col-lg-6">
                <div className="counter-left-content px-100 py-70">
                  <div className="section-title mb-30">
                    <span className="sub-title">{subtitle}</span>
                    <h2>{title}</h2>
                  </div>
                  <p>{desc}</p>
                  <Link href={'/about'} className="theme-btn style-five">
                     {btn_text}
                  </Link>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="counter-right">
                  <div className="row text-center">
                    {counter_data.map((c, i) => (
                      <div key={i} className="col-sm-6">
                        <div className="success-item style-three">
                          <span className="count-text">
                            <Counter number={c.number} text={c.text} />
                          </span>
                          <p>{c.title}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
