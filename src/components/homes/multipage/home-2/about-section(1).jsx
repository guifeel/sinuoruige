import Link from "next/link";

const about_data = {
  img: "/assets/images/about/about-two.jpg",
  subtitle: '公司消电检服务',
  title: '为您的成功做好准备，值得信赖的IT服务伙伴',
  desc: '我们致力于为企业提供专业的IT服务与解决方案，助力业务高效、安全、可持续发展。',
  lists: [
    '公司业务不断扩展与提升',
    '提供多种版本与灵活选择',
    '优化用户体验，提升交互效率',
    '高速传输与先进接口支持'
  ]
}


const { img, subtitle, title, desc, lists } = about_data;

const AboutSection = ({ padd }) => {
  return (
    <>
      <section className={`about-two pt-100 rpt-80 pb-195 rpb-100 ${padd ? padd : ''}`} id="about">
        <div className="container">
          <div className="about-wrap pt-20">
            <div className="row">
              <div className="col-lg-6">
                <div className="about-two-image rmb-70 wow fadeInLeft delay-0-2s">
                  <img src={img} alt="About" />
                </div>
              </div>
              <div className="col-lg-6 align-self-end">
                <div className="about-content pt-75 rpt-20 pr-70 rpr-0 wow fadeInRight delay-0-2s">
                  <div className="section-title mb-35">
                    <span className="sub-title">{subtitle}</span>
                    <h2>{title}</h2>
                  </div>
                  <p>{desc}</p>
                  <ul className="list-style-three mt-15">
                    {lists.map((list, i) => (
                      <li key={i}>{list}</li>
                    ))}
                  </ul>
                  <Link href={'/about'} className="theme-btn style-three mt-25">
                    查看详情
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutSection;