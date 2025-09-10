// 示例服务数据（消防和电力）
const services = [
  {
    id: 1,
    title: '消防系统监控',
    icon: '/assets/images/services/fire-monitoring.png',
    home_7: true
  },
  {
    id: 2,
    title: '电力运维管理',
    icon: '/assets/images/services/power-maintenance.png',
    home_7: true
  },
  {
    id: 3,
    title: '智能报警系统',
    icon: '/assets/images/services/alarm-system.png',
    home_7: true
  },
  {
    id: 4,
    title: '能源与碳资产分析',
    icon: '/assets/images/services/energy-analysis.png',
    home_7: true
  }
];

export default function ServicesItems() {
  const services_items = services.filter(ser => ser.home_7);
  return (
    <section className="services-seven rel text-center py-100 rpy-100"
      style={{ backgroundImage: `url(/assets/images/background/services.png)` }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="section-title mb-75">
              <span className="sub-title">我们的服务</span>
              <h2>消防与电力解决方案</h2>
            </div>
          </div>
        </div>
        <div className="row justify-content-center">
          {services_items.map((item, i) => (
            <div key={i} className="col-lg-4 col-sm-6">
              <div className="service-item-seven">
                <img src={item.icon} alt={item.title} />
                <h3>{item.title}</h3>
                <a href={`/service-details/${item.id}`} className="read-more">
                  查看详情 <i className="fas fa-long-arrow-alt-right"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="circle-drop-one"></div>
      <div className="circle-drop-two"></div>
      <div className="service-triangle">
        <img src="/assets/images/shapes/service-triangle.png" alt="Triangle" />
      </div>
      <div className="service-line">
        <img src="/assets/images/shapes/service-line.png" alt="Line" />
      </div>
    </section>
  )
}
