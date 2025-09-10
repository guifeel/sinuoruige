import FactCounter from "@/components/fact-counter";


const about_data = {
  title: '公司消防与电气检测服务',
  subtitle: '为您的安全生产保驾护航，值得信赖的检测服务提供商',
  desc: "我们专注于消防设施检测、电气系统检测与评估，确保企业安全运行，降低火灾与用电风险，为合规与安全提供有力保障。",
  lists: [
    '消防系统检测（报警、喷淋、消火栓、灭火器等）',
    '电气安全检测（配电室、线路、设备）',
    '隐患排查与风险评估',
    '安全合规报告与技术支持'
  ],
}



const { title, subtitle, desc, lists } = about_data;

const AboutSection = ({ about_2 }) => {
  return (
    <>
      <section className={`about-section ${about_2 ? 'pt-120 pb-240 rpt-100'
        : 'bg-light-black pt-120 rpt-100'}`} id="about">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="about-image-shape rmb-70">
                <img src="/assets/images/about/about.png" alt="About" />
              </div>
            </div>
            <div className="col-lg-6">
              <div className={`about-content ${about_2 ? '' : 'text-white'} pr-70 rpr-0`}>
                <div className="section-title mb-35">
                  <span className="sub-title">{title}</span>
                  <h2>{subtitle}</h2>
                </div>
                <p>{desc}</p>
                <ul className="list-style-one mt-15">
                  {lists.map((list, i) => (
                    <li key={i}>{list}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          {/* fact counter start */}
          {!about_2 && <FactCounter />}
          {/* fact counter end */}
        </div>
      </section>
    </>
  );
};

export default AboutSection;