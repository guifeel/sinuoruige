"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import ScrollspyNav from "react-scrollspy-navigation";

import logo from "@/assets/images/logos/logo.png";
import Drawer from "@/components/common/Drawer";
import useSticky from "@/hooks/use-sticky";
import useToggle from "@/hooks/useToggle";
import NavMenus from "./nav-menus";

const HeaderThree = ({ onePage = false }) => {
  const { headerSticky } = useSticky();
  const [drawer, setValue] = useToggle();
  const handleClick = () => {
    setValue.toggle();
  };

  return (
    <>
      <header
        className={`main-header header-three text-white ${headerSticky ? "fixed-header" : ""
          }`}
      >
        {/* 顶部信息条 */}
        <div className="header-top-wrap bg-blue py-10">
          <div className="container">
            <div className="header-top d-flex justify-content-between">
              <div className="top-left">
                <ul>
                  <li>联系电话: <a href="tel:010-85295536">010-85295536</a></li>
                  <li>邮箱: <a href="mailto:13501002568@163.com">13501002568@163.com</a></li>
                </ul>
              </div>
              <div className="top-right">
                <div className="office-time">
                  <i className="far fa-clock"></i>
                  <span>办公时间: 08:00 - 18:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 主导航 */}
        <div className="header-upper">
          <div className="container clearfix">
            <div className="header-inner d-flex align-items-center justify-content-between">
              <div className="logo-outer">
                <div className="logo">
                  <Link href="/">
                    <Image src={logo} alt="公司Logo" />
                  </Link>
                </div>
              </div>

              <div className="nav-outer d-flex align-items-center">
                <nav className="main-menu navbar-expand-lg">
                  <div className="navbar-header">
                    <div className="mobile-logo py-15">
                      <Link href="/">
                        <Image src={logo} alt="公司Logo" />
                      </Link>
                    </div>

                    {/* 移动端菜单按钮 */}
                    <button
                      type="button"
                      className="navbar-toggle"
                      onClick={setValue.toggle}
                    >
                      <span className="icon-bar"></span>
                      <span className="icon-bar"></span>
                      <span className="icon-bar"></span>
                    </button>
                  </div>

                  <div className="navbar-collapse collapse clearfix">
                    {!onePage && <NavMenus />}
                    {onePage && (
                      <ScrollspyNav offsetTop={120} activeClass="is-active">
                        <ul className="navigation onepage clearfix three">
                          <li><a href="#home">首页</a></li>
                          <li><a href="#services">解决方案</a></li>
                          <li><a href="#about">产品中心</a></li>
                          <li><a href="#team">团队</a></li>
                          <li><a href="#gallery">公司动态</a></li>
                          <li><a href="#news">新闻资讯</a></li>
                          <li><a href="#contact">联系我们</a></li>
                        </ul>
                      </ScrollspyNav>
                    )}
                  </div>
                </nav>

                {/* 联系我们按钮 */}
                <div className="menu-btn">
                  <Link href="/contact" className="theme-btn">
                    联系我们
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 侧边抽屉菜单 */}
      <Drawer
        drawer={drawer}
        action={setValue.toggle}
        single_page={onePage}
        single_page_menu={
          <ScrollspyNav offsetTop={120} activeClass="is-active">
            <ul className="navigation onepage clearfix three">
              <li><a href="#home">首页</a></li>
              <li><a href="#services">解决方案</a></li>
              <li><a href="#about">产品中心</a></li>
              <li><a href="#team">团队</a></li>
              <li><a href="#gallery">公司动态</a></li>
              <li><a href="#news">新闻资讯</a></li>
              <li><a href="#contact">联系我们</a></li>
            </ul>
          </ScrollspyNav>
        }
      />
    </>
  );
};

export default HeaderThree;
