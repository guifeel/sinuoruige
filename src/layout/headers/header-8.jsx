'use client';
import NavMenus from './nav-menus';
import logo from '@/assets/images/logos/logo-white-three.png';
import Image from 'next/image';
import { useState } from 'react';

import useSticky from '@/hooks/use-sticky';
import ScrollspyNav from 'react-scrollspy-navigation';
import Link from 'next/link';
import useToggle from '@/hooks/useToggle';
import Drawer from '@/components/common/Drawer';

const HeaderNine = ({ onePage = false }) => {
  const { headerSticky } = useSticky();
  const [showSearch, setShowSearch] = useState(false);
  const [drawer, setValue] = useToggle();
  const handleClick = () => {
    setValue.toggle()
  }
  return (
    <>
      <header className={`main-header header-nine text-white ${headerSticky ? 'fixed-header' : ''}`}>
        {/* 顶部导航 */}
        <div className="header-upper">
          <div className="container clearfix">
            <div className="header-inner d-flex align-items-center">
              <div className="logo-outer">
                <div className="logo">
                  <Link href="/">
                    <Image src={logo} alt="网站Logo" />
                  </Link>
                </div>
              </div>

              <div className="nav-outer clearfix d-flex align-items-center">
                {/*  主菜单  */}
                <nav className="main-menu navbar-expand-lg ms-lg-auto">
                  <div className="navbar-header">
                    <div className="mobile-logo py-15">
                      <Link href="/">
                        <Image src={logo} alt="网站Logo" />
                      </Link>
                    </div>

                    {/*  移动端切换按钮 */}
                    <button type="button" className="navbar-toggle" onClick={setValue.toggle}>
                      <span className="icon-bar"></span>
                      <span className="icon-bar"></span>
                      <span className="icon-bar"></span>
                    </button>
                  </div>

                  <div className="navbar-collapse collapse clearfix">
                    {/* 导航菜单 */}
                    {!onePage && <NavMenus />}
                    {onePage && <ScrollspyNav offsetTop={100} activeClass="is-active">
                      <ul className="navigation onepage clearfix nine">
                        <li><a href="#home">首页</a></li>
                        <li><a href="#action">行动</a></li>
                        <li><a href="#sellers">卖家</a></li>
                        <li><a href="#collection">收藏</a></li>
                        <li><a href="#categories">分类</a></li>
                        <li><a href="#testimonial">客户评价</a></li>
                        <li><a href="#news">新闻</a></li>
                      </ul>
                    </ScrollspyNav>}
                  </div>
                </nav>

                {/*  搜索与购物图标 */}
                <div className="menu-icons">
                  {/* 搜索框 */}
                  <div className="nav-search mx-15">
                    <button className="fa fa-search" onClick={() => setShowSearch(!showSearch)}></button>
                    <form className={`${showSearch ? '' : 'hide'}`}>
                      <input type="text" placeholder="搜索..." className="searchbox" required />
                      <button type="submit" className="searchbutton fa fa-search"></button>
                    </form>
                  </div>

                  {/* 购物袋 */}
                  <button>
                    <i className="fas fa-shopping-bag"></i>
                    <span className="number">0</span>
                  </button>
                </div>

                {/*  钱包连接按钮 */}
                <div className="menu-btn">
                  <a href="#" className="theme-btn gradient-btn-one">连接钱包</a>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* 结束 Header Upper */}
      </header>

      {/* 移动端抽屉菜单 */}
      <Drawer
        drawer={drawer}
        action={setValue.toggle}
        single_page={onePage}
        home_nine={true}
        single_page_menu={<ScrollspyNav offsetTop={0} activeClass="is-active">
          <ul className="navigation onepage clearfix nine">
            <li onClick={handleClick}><a href="#home">首页</a></li>
            <li onClick={handleClick}><a href="#action">行动</a></li>
            <li onClick={handleClick}><a href="#sellers">卖家</a></li>
            <li onClick={handleClick}><a href="#collection">收藏</a></li>
            <li onClick={handleClick}><a href="#categories">分类</a></li>
            <li onClick={handleClick}><a href="#testimonial">客户评价</a></li>
            <li onClick={handleClick}><a href="#news">新闻</a></li>
          </ul>
        </ScrollspyNav>}
      />
    </>
  );
};

export default HeaderNine;
