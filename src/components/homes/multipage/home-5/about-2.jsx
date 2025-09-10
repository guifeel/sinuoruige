import Link from "next/link";

const about_contents = {
  subtitle: '公司消电检服务',
  title: '为您的成功做好准备，全球值得信赖的IT专家',
  desc: '我们提供端到端的消电检与IT解决方案，涵盖运维管理、系统开发与安全防护，确保企业业务持续稳定。',
  lists: ['最佳IT解决方案', '专业网站与应用开发', '工程化产品服务'],
  btn_text: '了解更多',
  about_img: '/assets/images/about/about-four.jpg',
  about_img_2: '/assets/images/about/about-five-two.jpg',
  about_img_3: '/assets/images/about/about-four-2.jpg',
}

const { subtitle, title, desc, lists, btn_text, about_img, about_img_2, about_img_3 } = about_contents;

export default function AboutTwo() {
  return (
    <>
      <section className="about-section style-fiver py-120 rpy-100">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="about-content-six pr-90 rpr-0 rmb-65 wow fadeInLeft delay-0-2s">
                <div className="section-title mb-25">
                  <span className="sub-title">{subtitle}</span>
                  <h2>{title}</h2>
                </div>
                <p>{desc}</p>
                <ul className="list-style-one mt-25 pb-10">
                  {lists.map((list, i) => (
                    <li key={i}>{list}</li>
                  ))}
                </ul>
                <Link href={'/about'} className="theme-btn mt-25">
                   {btn_text}
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="about-four-images text-center wow fadeInRight delay-0-2s">
                <div className="row align-items-center">
                  <div className="col-6">
                    <img src={about_img} alt="About" />
                    <img className="about-bg-circle d-block mx-auto" src="/assets/images/about/about-circle-dots.png" alt="About" />
                  </div>
                  <div className="col-6">
                    <img className="mb-35 d-block mx-auto" src={about_img_2} alt="Logo" />
                    <img src={about_img_3} alt="About" />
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
