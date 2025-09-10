// 关于我们内容数据
const about_contents = {
  subtitle: '管理', // 小标题
  title: "你可能需要的最佳调查工具", // 主标题
  services_items: [ // 服务项
    {
      icon: 'flaticon flaticon-3d-printing', // 图标类名
      title: '完全响应式', // 服务标题
      text: '在增强的欧几里得模式下，整数化处理和渐进式布局。' // 服务描述
    },
    {
      icon: 'flaticon flaticon-bars',
      title: '报告与分析',
      text: '在增强的欧几里得模式下，整数化处理和渐进式布局。'
    },
  ],
  img: '/assets/images/about/about-six.png', // 主图
  img_2: '/assets/images/about/about-graph.png' // 图表图
}

const { subtitle, title, services_items, img, img_2 } = about_contents;

export default function AboutSection({ padd }) {
  return (
    <>
      <section className={`about-section-six ${padd ? padd : 'pb-120 rpb-100'}`} id="about">
        <div className="container">
          <div className="row align-items-center">

            {/* 左侧文本内容 */}
            <div className="col-md-6">
              <div className="about-six-content mr-65 rmr-0">
                <div className="section-title mb-35">
                  <span className="sub-title">{subtitle}</span> {/* 小标题 */}
                  <h2>{title}</h2> {/* 主标题 */}
                </div>

                {/* 服务列表 */}
                {services_items.map((ser, i) => (
                  <div key={i} className="service-item-six">
                    <div className="icon">
                      <i className={ser.icon}></i>
                    </div>
                    <div className="service-content">
                      <h5>{ser.title}</h5>
                      <p>{ser.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 右侧图片 */}
            <div className="col-md-6">
              <div className="about-shape-six ml-50 rml-0 pr-3">
                <img src={img} alt="关于我们" />
                <img className="about-graph" src={img_2} alt="图表" />
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
