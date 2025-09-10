import Link from "next/link";

// 关于我们内容数据（消防与电力行业）
const about_contents = {
  about_img: '/assets/images/about/about-seven.png', // 图片
  subtitle: '02 我们的服务', // 小标题
  title: '智慧消防与电力运维解决方案', // 主标题
  text: '我们致力于为各类建筑提供专业的消防系统监控、电力设备运维和智能管理服务，确保安全与效率。', // 描述文字
  lists: [
    '实时监控消防与电力设备状态',
    '智能报警与故障预警系统',
    '高效巡检与维护管理'
  ], // 列表项
  btn_text: '了解更多' // 按钮文字
}

const { about_img, subtitle, title, text, lists, btn_text } = about_contents;

const AboutSection = ({ padd }) => {
  return (
    <>
      <section className={`about-seven rel z-1 pt-150 rpt-30 ${padd ? padd : ''}`} id="about">
        <div className="container">
          <div className="row align-items-center">

            {/* 左侧图片 */}
            <div className="col-lg-7">
              <div className="about-seven-image rmb-60">
                <img src={about_img} alt="关于我们" />
              </div>
            </div>

            {/* 右侧文字内容 */}
            <div className="col-lg-5">
              <div className="about-seven-content">
                <div className="section-title mb-30">
                  <span className="sub-title">{subtitle}</span>
                  <h2>{title}</h2>
                </div>
                <p>{text}</p>

                {/* 列表 */}
                <ul className="list-style-three mt-35 mb-50">
                  {lists.map((l, i) => <li key={i}>{l}</li>)}
                </ul>

                {/* 按钮 */}
                <Link href={'/about'} className="theme-btn style-eight">
                  {btn_text} <i className="fas fa-long-arrow-alt-right"></i>
                </Link>
              </div>
            </div>

          </div>
        </div>

        {/* 圆形装饰 */}
        <div className="circle-drop"></div>
      </section>
    </>
  );
};

export default AboutSection;
