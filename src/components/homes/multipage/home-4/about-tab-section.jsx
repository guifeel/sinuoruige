"use client";
import { useState } from "react";
import FactCounter from "@/components/fact-counter";

const about_content_data = {
  subtitle: "我们是谁",
  title: (
    <>
      我们专注于 <br />
      专业的消防、电气与电力服务
    </>
  ),
  tabs: [
    {
      active: true,
      icon: "flaticon flaticon-web-maintenance",
      title: "消防检测",
    },
    { icon: "flaticon flaticon-web-development-4", title: "电气检测" },
    { icon: "flaticon flaticon-web-programming", title: "电力施工" },
    { icon: "flaticon flaticon-coding-5", title: "电力监控" },
  ],
  tab_content: [
    {
      active: true,
      img: "/assets/images/about/about-tab.png",
      subtitle: "消防检测服务",
      title: "保障企业消防安全，降低火灾风险",
      desc: "提供专业的消防设施检测与评估，包括火灾自动报警系统、喷淋系统、消火栓、灭火器等，确保企业消防安全达标。",
      lists: [
        "火灾报警系统检测",
        "喷淋与消火栓设施检测",
        "灭火器巡检及维护",
        "隐患排查与整改建议",
      ],
    },
    {
      img: "/assets/images/about/about.png",
      subtitle: "电气检测服务",
      title: "保障企业电气系统安全运行",
      desc: "对配电室、线路、用电设备进行检测与评估，降低电气火灾及用电隐患，提升用电安全。",
      lists: [
        "配电室安全检测",
        "线路及用电设备巡检",
        "电气隐患排查",
        "安全合规报告",
      ],
    },
    {
      img: "/assets/images/about/about-tab.png",
      subtitle: "电力施工服务",
      title: "高效安全的电力施工方案",
      desc: "提供从设计、施工到验收的全流程电力施工服务，确保施工安全与工程质量。",
      lists: [
        "高压/低压电力施工",
        "施工安全管理",
        "工程质量监控",
        "项目验收与维护",
      ],
    },
    {
      img: "/assets/images/about/about.png",
      subtitle: "电力监控服务",
      title: "智能监控保障企业用电安全",
      desc: "通过电力监控系统实时监控企业用电情况，预防异常状况发生，确保供电安全稳定。",
      lists: [
        "智能用电监控系统",
        "实时故障报警",
        "用电数据分析",
        "系统优化与维护",
      ],
    },
  ],
};


const { subtitle, title, tabs, tab_content } = about_content_data;

const AboutTabSection = () => {
  const [activeTab, setActiveTab] = useState(0);
  return (
    <>
      <section className="about-tab-section bg-light-black text-white pb-120 rpb-100">
        <div className="container">
          {/* fact counter start */}
          <FactCounter />
          {/* fact counter end */}
          <div className="section-title text-center mb-55">
            <span className="sub-title">{subtitle}</span>
            <h2>{title}</h2>
          </div>

          <ul className="nav about-tab" role="tablist">
            {tabs.map((tab, i) => (
              <li key={i} className="nav-item" role="presentation">
                <a
                  className={`nav-link ${activeTab === i ? "active" : ""}`}
                  onClick={() => setActiveTab(i)}
                  role="tab"
                  aria-controls={`tabContent${i}`}
                  aria-selected={activeTab === i ? "true" : "false"}
                >
                  <i className={tab.icon}></i>
                  <h3>{tab.title}</h3>
                </a>
              </li>
            ))}
          </ul>

          <div className="tab-content about-tab-content">
            {tab_content.map((content, i) => (
              <div
                key={i}
                className={`tab-pane fade ${
                  activeTab === i ? "show active" : ""
                }`}
                id={`tabContent${i}`}
                role="tabpanel"
                aria-labelledby={`tabContent${i}`}
              >
                <div className="row align-items-center">
                  <div className="col-lg-6">
                    <div className="about-image-shape rmb-70">
                      <img src={content.img} alt="About" />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="about-content pr-70 rpr-0">
                      <div className="section-title mb-35">
                        <span className="sub-title">{content.subtitle}</span>
                        <h2>{content.title}</h2>
                      </div>
                      <p>{content.desc}</p>
                      <ul className="list-style-one mt-15">
                        {content.lists.map((list, j) => (
                          <li key={j}>{list}</li>
                        ))}
                      </ul>
                    </div>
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

export default AboutTabSection;
