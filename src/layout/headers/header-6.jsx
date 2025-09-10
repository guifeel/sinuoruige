'use client';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import ScrollspyNav from 'react-scrollspy-navigation';

import logo from '@/assets/images/logos/logo-three.png';
import Drawer from '@/components/common/Drawer';
import useSticky from '@/hooks/use-sticky';
import useToggle from '@/hooks/useToggle';
import NavMenus from './nav-menus';

const HeaderSix = ({ onePage = false }) => {
  const { headerSticky } = useSticky();
  const [showSearch, setShowSearch] = useState(false);
  const [drawer, setValue] = useToggle();
  const handleClick = () => setValue.toggle();

  return (
    <>
      <header className={`main-header header-six ${headerSticky ? 'fixed-header' : ''}`}>
        <div className="header-upper">
          <div className="container clearfix">
            <div className="header-inner d-flex align-items-center justify-content-between">

              {/* Logo */}
              <div className="logo-outer">
                <Link href="/">
                  <Image src={logo} alt="公司Logo" />
                </Link>
              </div>

              {/* 导航菜单 */}
              <div className="nav-outer d-flex align-items-center">
                <nav className="main-menu navbar-expand-lg">
                  <div className="navbar-header">
                    {/* 移动端 Logo */}
                    <div className="mobile-logo py-15">
                      <Link href="/">
                        <Image src={logo} alt="公司Logo" />
                      </Link>
                    </div>

                    {/* 折叠按钮 */}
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
                        <ul className="navigation onepage clearfix">
                          <li><a href="#home">首页</a></li>
                          <li><a href="#services">解决方案</a></li>
                          <li><a href="#about">关于我们</a></li>
                          <li><a href="#team">团队</a></li>
                          <li><a href="#pricing">报价</a></li>
                          <li><a href="#testimonial">客户评价</a></li>
                        </ul>
                      </ScrollspyNav>
                    )}
                  </div>
                </nav>

                {/* 搜索 & 购物车 */}
                <div className="menu-icons d-flex align-items-center mx-15">
                  <div className="nav-search me-3">
                    <button className="fa fa-search" onClick={() => setShowSearch(!showSearch)}></button>
                    <form className={`${showSearch ? '' : 'hide'}`}>
                      <input type="text" placeholder="搜索内容" className="searchbox" required />
                      <button type="submit" className="searchbutton fa fa-search"></button>
                    </form>
                  </div>
                  <button>
                    <i className="fas fa-shopping-cart"></i>
                  </button>
                </div>

                {/* 登录/注册按钮 */}
                <div className="menu-btn">
                  <Link href="#" className="theme-btn style-seven">登录 / 注册</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 移动端抽屉菜单 */}
      <Drawer
        drawer={drawer}
        action={setValue.toggle}
        single_page={onePage}
        single_page_menu={
          <ScrollspyNav offsetTop={100} activeClass="is-active">
            <ul className="navigation onepage clearfix">
              <li onClick={handleClick}><a href="#home">首页</a></li>
              <li onClick={handleClick}><a href="#services">解决方案</a></li>
              <li onClick={handleClick}><a href="#about">关于我们</a></li>
              <li onClick={handleClick}><a href="#team">团队</a></li>
              <li onClick={handleClick}><a href="#pricing">报价</a></li>
              <li onClick={handleClick}><a href="#testimonial">客户评价</a></li>
            </ul>
          </ScrollspyNav>
        }
      />
    </>
  );
};

export default HeaderSix;
