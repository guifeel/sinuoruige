import { useState } from "react";
import Link from "next/link";

function Drawer({ drawer, action, single_page, single_page_menu, home_nine, home_seven }) {
  const [itemSize, setSize] = useState("0px");
  const [item, setItem] = useState("");
  const handler = (e, value) => {
    const getItems = document.querySelectorAll(`#${value} li`).length;
    if (getItems > 0) {
      if (item !== value) {
        setSize(`${50 * getItems}px`);
        setItem(value);
      } else {
        setItem("");
      }
    }
  };
  return (
    <>
      <div onClick={(e) => action(e)} className={`off_canvars_overlay ${drawer ? "active" : ""}`}></div>
      <div className="offcanvas_menu">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <div className={`offcanvas_menu_wrapper ${drawer ? "active" : ""} ${home_nine ? 'home_nine' : ''}`}>
                <Link href="/" className="offcanvas-brand text-center mb-40 d-block">
                  <img src={'/assets/images/logos/logo-three.png'} alt="logo" />
                </Link>
                <div id="menu" className={`text-start ${home_seven ? 'home_seven' : ''}`}>
                  {!single_page && <ul className="offcanvas_main_menu">
                    <li onClick={(e) => handler(e, "home")}
                      id="home" className="menu-item-has-children active">
                      <span className="menu-expand">
                        <i className="fa fa-angle-down"></i>
                      </span>
                      <a href="#">首页多页</a>
                      <ul
                        className="sub-menu"
                        style={{
                          height: item === "home" ? itemSize : "0px",
                        }}
                      >
                        <li><Link href="/">首页 1</Link></li>
                        <li><Link href="/home-2">首页 2</Link></li>
                        <li><Link href="/home-3">首页 3</Link></li>
                        <li><Link href="/home-4">首页 4</Link></li>
                        <li><Link href="/home-5">首页 5</Link></li>
                        <li><Link href="/home-6">首页 6</Link></li>
                        <li><Link href="/home-7">首页 7</Link></li>
                        <li><Link href="/home-8">首页 8</Link></li>
                        <li><Link href="/home-9">首页 9</Link></li>
                      </ul>
                    </li>
                    <li onClick={(e) => handler(e, "home-one-page")}
                      id="home-one-page" className="menu-item-has-children active">
                      <span className="menu-expand">
                        <i className="fa fa-angle-down"></i>
                      </span>
                      <a href="#">首页单页</a>
                      <ul
                        className="sub-menu"
                        style={{
                          height: item === "home-one-page" ? itemSize : "0px",
                        }}
                      >
                        <li><Link href="/home-1-one-page">首页 1</Link></li>
                        <li><Link href="/home-2-one-page">首页 2</Link></li>
                        <li><Link href="/home-3-one-page">首页 3</Link></li>
                        <li><Link href="/home-4-one-page">首页 4</Link></li>
                        <li><Link href="/home-5-one-page">首页 5</Link></li>
                        <li><Link href="/home-6-one-page">首页 6</Link></li>
                        <li><Link href="/home-7-one-page">首页 7</Link></li>
                        <li><Link href="/home-8-one-page">首页 8</Link></li>
                        <li><Link href="/home-9-one-page">首页 9</Link></li>
                      </ul>
                    </li>
                    <li onClick={(e) => handler(e, "abouts")} id="abouts" className="menu-item-has-children active">
                      <span className="menu-expand"><i className="fa fa-angle-down"></i></span>
                      <a href="#">关于我们</a>
                      <ul className="sub-menu" style={{ height: item === "abouts" ? itemSize : "0px" }}>
                        <li><Link href="/about">关于 1</Link></li>
                        <li><Link href="/about-2">关于 2</Link></li>
                        <li><Link href="/about-3">关于 3</Link></li>
                        <li><Link href="/about-4">关于 4</Link></li>
                        <li><Link href="/about-5">关于 5</Link></li>
                        <li><Link href="/about-6">关于 6</Link></li>
                        <li><Link href="/about-7">关于 7</Link></li>
                      </ul>
                    </li>
                    <li onClick={(e) => handler(e, "service")} id="service" className="menu-item-has-children active">
                      <span className="menu-expand"><i className="fa fa-angle-down"></i></span>
                      <a href="#">服务</a>
                      <ul className="sub-menu" style={{ height: item === "service" ? itemSize : "0px" }}>
                        <li><Link href="/services">服务 1</Link></li>
                        <li><Link href="/services-2">服务 2</Link></li>
                        <li><Link href="/services-3">服务 3</Link></li>
                        <li><Link href="/services-4">服务 4</Link></li>
                        <li><Link href="/services-5">服务 5</Link></li>
                        <li><Link href="/services-6">服务 6</Link></li>
                        <li><Link href="/service-details">服务详情</Link></li>
                      </ul>
                    </li>
                    <li onClick={(e) => handler(e, "portfolio")} id="portfolio" className="menu-item-has-children active">
                      <span className="menu-expand"><i className="fa fa-angle-down"></i></span>
                      <a href="#">作品集</a>
                      <ul className="sub-menu" style={{ height: item === "portfolio" ? itemSize : "0px" }}>
                        <li><Link href="/portfolio">作品集 1</Link></li>
                        <li><Link href="/portfolio-2">作品集 2</Link></li>
                        <li><Link href="/portfolio-3">作品集 3</Link></li>
                        <li><Link href="/portfolio-4">作品集 4</Link></li>
                        <li><Link href="/portfolio-details">案例展示</Link></li>
                      </ul>
                    </li>
                    <li onClick={(e) => handler(e, "Pages")} id="Pages" className="menu-item-has-children active">
                      <span className="menu-expand"><i className="fa fa-angle-down"></i></span>
                      <a href="#">页面</a>
                      <ul className="sub-menu" style={{ height: item === "Pages" ? itemSize : "0px" }}>
                        <li><Link href="/counter">计数器</Link></li>
                        <li><Link href="/shop">商城</Link></li>
                        <li><Link href="/shop-details">商城详情</Link></li>
                        <li><Link href="/pricing">价格 1</Link></li>
                        <li><Link href="/pricing-2">价格 2</Link></li>
                        <li><Link href="/pricing-3">价格 3</Link></li>
                        <li><Link href="/pricing-4">价格 4</Link></li>
                        <li><Link href="/pricing-5">价格 5</Link></li>
                        <li><Link href="/pricing-6">价格 6</Link></li>
                        <li><Link href="/team-1">团队 1</Link></li>
                        <li><Link href="/team-2">团队 2</Link></li>
                        <li><Link href="/team-3">团队 3</Link></li>
                        <li><Link href="/team-4">团队 4</Link></li>
                        <li><Link href="/team-single">团队详情</Link></li>
                        <li><Link href="/404">404 页面</Link></li>
                      </ul>
                    </li>
                    <li onClick={(e) => handler(e, "Blogs")} id="Blogs" className="menu-item-has-children active">
                      <span className="menu-expand"><i className="fa fa-angle-down"></i></span>
                      <a href="#">博客</a>
                      <ul className="sub-menu" style={{ height: item === "Blogs" ? itemSize : "0px" }}>
                        <li><Link href="/blog">博客首页</Link></li>
                        <li><Link href="/blog-details">博客详情</Link></li>
                      </ul>
                    </li>
                    <li id="contact" className="menu-item-has-children active">
                      <Link href="/contact">联系我们</Link>
                    </li>
                  </ul>}
                  {single_page &&
                    <div className="offcanvas_main_menu" onClick={(e) => handler(e, "one-page")} id="one-page">
                      {single_page_menu}
                    </div>
                  }
                </div>
                <div className="offcanvas-social">
                  <ul className="text-center">
                    <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
                    <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                    <li><a href="#"><i className="fab fa-instagram"></i></a></li>
                    <li><a href="#"><i className="fab fa-dribbble"></i></a></li>
                  </ul>
                </div>
                <div className="footer-widget-info">
                  <ul>
                    <li><a href="#"><i className="fa fa-envelope"></i> support@restly.com</a></li>
                    <li><a href="#"><i className="fa fa-phone"></i> +(642) 342 762 44</a></li>
                    <li><a href="#"><i className="fa fa-map-marker-alt"></i> 442 Belle Terre街, 7楼, 旧金山, AV 4206</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Drawer;
