import ContactInfo from "../common/contact-info";

export default function PortfolioDetailsArea({ item }) {
  return (
    <section className="portfolio-details pt-120 rpt-100 pb-90 rpb-100">
      <div className="container">
        <div className="row">
          <div className="col-lg-8">
            <div className="portfolio-details-content rmb-55">
              <div className="image mb-35">
                <img src={item.img} alt="作品详情" />
              </div>
              <h2>{item.title}</h2>
              <p>
                本项目为示例作品描述，展示了项目的核心内容和设计理念。通过该案例可以清楚地了解项目的整体风格、布局以及功能实现。适用于企业展示、个人作品集等多种场景，具有较高的参考价值和展示效果。
              </p>
              <div className="row mt-45">
                <div className="col-sm-6">
                  <div className="image mb-30">
                    <img src="/assets/images/gallery/portfolio-middle-1.jpg" alt="作品展示" />
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="image mb-30">
                    <img src="/assets/images/gallery/portfolio-middle-2.jpg" alt="作品展示" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="portfolio-sidebar">
              <div className="widget widget-portfolio-info bg-lighter p-45">
                <h3 className="widget-title">项目详情</h3>
                <ul>
                  <li>
                    <h4>项目名称：</h4>
                    <p>{item.title}</p>
                  </li>
                  <li>
                    <h4>客户：</h4>
                    <p>管理团队</p>
                  </li>
                  <li>
                    <h4>分类：</h4>
                    <p>模板区块</p>
                  </li>
                  <li>
                    <h4>项目年份：</h4>
                    <p>2021年8月12日</p>
                  </li>
                </ul>
              </div>
              <div
                className="widget contact-info-widget contact-image-number style-two bgs-cover overlay"
                style={{ backgroundImage: 'url(/assets/images/contact/home-two.jpg)' }}
              >
                {/* 联系方式开始 */}
                <ContactInfo />
                {/* 联系方式结束 */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
