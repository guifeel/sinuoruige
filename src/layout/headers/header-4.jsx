'use client';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import ScrollspyNav from 'react-scrollspy-navigation';

import logo from '@/assets/images/logos/logo.png';
import useSticky from '@/hooks/use-sticky';
import useToggle from '@/hooks/useToggle';
import { SocialLinksOne } from '../social-links';
import NavMenus from './nav-menus';
import Drawer from '@/components/common/Drawer';

const HeaderFour = ({ onePage = false }) => {
  const { headerSticky } = useSticky();
  const [showSearch, setShowSearch] = useState(false);
  const [drawer, setValue] = useToggle();
  const handleClick = () => setValue.toggle();

  return (
    <>
      <header className={`main-header header-four ${headerSticky ? 'fixed-header' : ''}`}>
        {/* 顶部信息条 */}
        <div className="header-top-wrap bg-lighter py-10">
          <div className="container">
            <div className="header-top d-flex justify-content-between">
              <div className="top-left">
                <ul>
                  <li>联系电话: <a href="tel:010-85295536">010-85295536</a></li>
                  <li>邮箱: <a href="mailto:13501002568@163.com">13501002568@163.com</a></li>
                  <li>地址: 奥地利梦想街45号</li>
                </ul>
              </div>
              <div className="top-right d-flex align-items-center">
                <div className="office-time me-3">
                  <i className="far fa-clock"></i>
                  <span>08:00 - 18:00</span>
                </div>
                <div className="social-style-one">
                  <SocialLinksOne />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Header-Upper */}
        <div className="header-upper text-white">
          <div className="container clearfix">
            <div className="header-inner d-flex align-items-center justify-content-between">
              {/* Logo */}
              <div className="logo-outer">
                <Link href="/">
                  <Image src={logo} alt="公司Logo" />
                </Link>
              </div>

              {/* 导航 */}
              <div className="nav-outer d-flex align-items-center">
                <nav className="main-menu navbar-expand-lg mx-lg-auto">
                  <div className="navbar-header">
                    <div className="mobile-logo py-15">
                      <Link href="/">
                        <Image src={logo} alt="公司Logo" />
                      </Link>
                    </div>
                    <button type="button" className="navbar-toggle" onClick={setValue.toggle}>
                      <span className="icon-bar"></span>
                      <span className="icon-bar"></span>
                      <span className="icon-bar"></span>
                    </button>
                  </div>

                  <div className="navbar-collapse collapse clearfix">
                    {!onePage && <NavMenus />}
                    {onePage && (
                      <ScrollspyNav offsetTop={100} activeClass="is-active">
                        <ul className="navigation onepage clearfix four">
                          <li><a href="#home">首页</a></li>
                          <li><a href="#services">服务</a></li>
                          <li><a href="#about">关于我们</a></li>
                          <li><a href="#gallery">产品展示</a></li>
                          <li><a href="#pricing">报价</a></li>
                          <li><a href="#news">新闻资讯</a></li>
                        </ul>
                      </ScrollspyNav>
                    )}
                  </div>
                </nav>

                {/* 搜索框 */}
                <div className="nav-search mx-25">
                  <button className="fa fa-search" onClick={() => setShowSearch(!showSearch)}></button>
                  <form className={`${showSearch ? '' : 'hide'}`}>
                    <input type="text" placeholder="搜索内容" className="searchbox" required />
                    <button type="submit" className="searchbutton fa fa-search"></button>
                  </form>
                </div>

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

      {/* 抽屉菜单 */}
      <Drawer
        drawer={drawer}
        action={setValue.toggle}
        single_page={onePage}
        single_page_menu={
          <ScrollspyNav offsetTop={100} activeClass="is-active">
            <ul className="navigation onepage clearfix four">
              <li onClick={handleClick}><a href="#home">首页</a></li>
              <li onClick={handleClick}><a href="#services">服务</a></li>
              <li onClick={handleClick}><a href="#about">关于我们</a></li>
              <li onClick={handleClick}><a href="#gallery">产品展示</a></li>
              <li onClick={handleClick}><a href="#pricing">报价</a></li>
              <li onClick={handleClick}><a href="#news">新闻资讯</a></li>
            </ul>
          </ScrollspyNav>
        }
      />
    </>
  );
};

export default HeaderFour;
