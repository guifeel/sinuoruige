import Link from 'next/link';
import { services } from '@/data';

const services_content = {
  subtitle: '公司消电检服务',
  title: '专业IT服务，助力您的业务稳健发展',
  desc: '我们为企业提供一站式的消电检与信息化解决方案，涵盖系统运维、数据管理、能耗分析与安全监控，帮助您实现降本增效。'
}

const { subtitle, title, desc } = services_content;

const Services = ({ s_page_4 }) => {
  return (
    <>
      <section className={`services-four pt-115 rpt-95 ${s_page_4 ? 'pb-100' : 'pb-210'} rpb-150`} id="services">
        <div className="container">
          <div className="row justify-content-between align-items-center mb-40">
            <div className="col-lg-6">
              <div className="section-title mb-35">
                <span className="sub-title">{subtitle}</span>
                <h2>{title}</h2>
              </div>
            </div>
            <div className="col-lg-5">
              <p>{desc}</p>
            </div>
          </div>
          <div className="row">
            {services.slice(23, 26).map((item, i) => (
              <div key={i} className="col-lg-4 col-sm-6">
                <div className="service-item-four wow fadeInUp delay-0-2s">
                  <div className="image">
                    <img src={item.img} alt="Service" />
                  </div>
                  <div className="service-four-content">
                    <div className="service-title-area">
                      <span className="category">{item.category}</span>
                      <h3>
                        <Link href={`/service-details/${item.id}`}>
                          {item.title}
                        </Link>
                      </h3>
                    </div>
                    <i className={item.icon}></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;