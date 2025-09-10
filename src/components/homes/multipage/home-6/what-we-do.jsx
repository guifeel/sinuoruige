import Link from 'next/link';

// 示例服务数据（消防和电力）
const services = [
  {
    id: 1,
    title: '消防系统监控',
    desc: '实时监控建筑消防设备状态，确保安全运行。',
    icon: 'flaticon-fire-alarm',
    color: 'bg-red',
    home_6: true
  },
  {
    id: 2,
    title: '电力运维管理',
    desc: '提供高效的电力设备巡检和运维方案。',
    icon: 'flaticon-electricity',
    color: 'bg-yellow',
    home_6: true
  },
  {
    id: 3,
    title: '智能报警系统',
    desc: '自动报警与故障预警，减少安全隐患。',
    icon: 'flaticon-alarm',
    color: 'bg-blue',
    home_6: true
  },
  {
    id: 4,
    title: '能源与碳资产分析',
    desc: '对能源消耗和碳排放进行智能分析和优化。',
    icon: 'flaticon-analytics',
    color: 'bg-green',
    home_6: true
  }
];

const WhatWeDo = () => {
  const servicesItems = services.filter(ser => ser.home_6);
  return (
    <>
      <section className="what-we-do-two text-center pt-115 rpt-95 pb-90 rpb-70" id="services">
        <div className="container">
          <div className="section-title mb-55">
            <span className="sub-title">我们的服务</span>
            <h2>消防与电力解决方案亮点</h2>
          </div>
          <div className="row justify-content-center">
            {servicesItems.map((ser, i) => (
              <div key={i} className="col-lg-3 col-sm-6">
                <div className={`feature-item-two ${ser.color}`}>
                  <div className="icon">
                    <i className={ser.icon}></i>
                  </div>
                  <div className="feature-line">
                    <span className="animate-bar"></span>
                  </div>
                  <h4>
                    <Link href={`/service-details/${ser.id}`}>
                      {ser.title}
                    </Link>
                  </h4>
                  <p>{ser.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default WhatWeDo;
