import Link from 'next/link';
import ContactInfo from '../common/contact-info';

const service_contents = {
  widget_services: [
    { link: '/service-details', title: '消防安全检测' },
    { link: '/service-details', title: '电力系统巡检', active: true },
    { link: '/service-details', title: '设备安装与维护' },
    { link: '/service-details', title: '电气安全评估' },
    { link: '/service-details', title: '应急预案与培训' },
  ],
  normal_services: [
    {
      icon: 'flaticon flaticon-fire-extinguisher',
      title: '消防设施维护',
      desc: '提供消防器材定期检查、维护和保养，确保设施可靠可用。'
    },
    {
      icon: 'flaticon flaticon-electricity',
      title: '电力设备巡检',
      desc: '定期巡检电力设备，保障系统稳定运行，预防故障发生。'
    },
    {
      icon: 'flaticon flaticon-light-bulb',
      title: '电气安全评估',
      desc: '对企业电气系统进行安全评估，发现潜在风险并提供解决方案。'
    },
  ]
}

const { widget_services, normal_services } = service_contents;

export default function ServicesDetailsArea({ item }) {
  return (
    <>
      <section className="service-details pt-120 rpt-100 pb-100 rpb-80">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div className="service-sidebar rmb-55 wow fadeInLeft delay-0-2s">
                <div className="widget widget-services">
                  <ul>
                    {widget_services.map((w, i) => (
                      <li key={i} className={`${w.active ? 'active' : ''}`}>
                        <Link href={`${w.link}`}>{w.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="widget contact-info-widget contact-image-number style-two bgs-cover overlay"
                  style={{ backgroundImage: `url(/assets/images/contact/home-two.jpg)` }}>
                  <ContactInfo />
                </div>
              </div>
            </div>
            <div className="col-lg-8">
              <div className="service-details-content wow fadeInRight delay-0-2s">
                <div className="image mb-40">
                  <img src="/assets/images/services/service-details.jpg" alt="Service Details" />
                </div>
                <h2>{item?.title}</h2>
                <p>
                  我们提供专业的消防与电力工程服务，包括系统巡检、设施维护、电气安全评估及应急培训，确保企业安全运行。
                </p>
                <ul className="list-style-three pt-15 pb-30">
                  <li>全面的消防设施检查与维护</li>
                  <li>定期电力系统巡检，预防故障</li>
                  <li>电气安全风险评估与整改建议</li>
                  <li>员工应急培训和演练指导</li>
                </ul>
                <h3>了解更多我们的服务项目</h3>
                <p>
                  我们致力于为客户提供全方位的消防与电力工程解决方案，保障企业安全、稳定、高效运行。
                </p>
                <div className="row pt-25">
                  {normal_services.map((ser, i) => (
                    <div key={i} className="col-xl-4 col-lg-6 col-md-4 col-sm-6">
                      <div className="service-normal style-two">
                        <div className="icon">
                          <i className={`${ser.icon}`}></i>
                        </div>
                        <h6>{ser.title}</h6>
                        <p>{ser.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
