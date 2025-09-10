import Link from "next/link";

const about_content = { 
  img: '/assets/images/about/about-three-1.jpg',
  img_2: '/assets/images/about/about-three-2.jpg',
  subtitle: '公司消电检服务',
  title: '为您的成功做好准备，值得信赖的IT服务伙伴',
  desc: '我们致力于为企业提供专业的消电检及IT服务，确保系统安全、稳定与高效运行。',
  lists: [
    '公司业务持续扩展与升级',
    '提供多样化版本与灵活选择',
    '优化使用体验与操作便捷性',
    '高速传输与前沿技术支持'
  ],
  btn_text: '查看详情'
}

const { img, img_2, subtitle, title, desc, lists, btn_text } = about_content;

const AboutArea = ({ padd }) => {
  return (
    <>
      <section className={`about-three ${padd ? padd : 'py-120 rpy-100'}`} id="about">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="about-three-image rmb-60 mr-10 rmr-0 wow fadeInLeft delay-0-2s">
                <img src={img} alt="About" />
                <img src={img_2} alt="About" />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="about-content pl-70 rpl-0 wow fadeInRight delay-0-2s">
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

export default AboutArea;