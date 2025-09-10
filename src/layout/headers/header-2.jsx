'use client';
import Image from 'next/image';
import Link from 'next/link';
import ScrollspyNav from "react-scrollspy-navigation";

import logo from '@/assets/images/logos/logo.png';
import Drawer from '@/components/common/Drawer';
import useSticky from '@/hooks/use-sticky';
import useToggle from '@/hooks/useToggle';
import { SocialLinksOne } from '../social-links';
import NavMenus from './nav-menus';

const HeaderTwo = ({ onePage = false }) => {
  const { headerSticky } = useSticky();
  const [drawer, setValue] = useToggle();
  const handleClick = () => {
    setValue.toggle()
  }

  return (
    <>
      <header className={`main-header header-two text-white bg-dark-blue ${headerSticky ? 'fixed-header' : ''}`}>
        {/* PC端Logo */}
        <div className="logo-outer bg-dark-blue py-30 px-100 d-none d-lg-flex align-items-center">
          <div className="logo">
            <Link href="/">
              <Image src={logo} alt="公司Logo" />
            </Link>
          </div>
        </div>

        <div className="header-wrap align-self-center">
          {/* 顶部信息条 */}
          <div className="header-top py-10">
            <div className="top-left">
              <ul>
                <li>联系电话: <a href="callto:010-85295536">010-85295536</a></li>
                <li>邮箱: <a href="mailto:13501002568@163.com">13501002568@163.com</a></li>
                <li>地址: 北京市房山区良乡凯旋大街建设路18号-D25259</li>
              </ul>
            </div>
            <div className="top-right">
              <div className="office-time">
                <i className="far fa-clock"></i><span>办公时间: 08:00 - 18:00</span>
              </div>
              <div className="social-style-one">
                <SocialLinksOne />
              </div>
            </div>
          </div>

          {/* 主导航 */}
          <div className="header-upper">
            <div className="container-fluid clearfix">
              <div className="header-inner d-flex align-items-center">
                <div className="nav-outer clearfix d-flex align-items-center">
                  <nav className="main-menu navbar-expand-lg">
                    <div className="navbar-header">
                      {/* 移动端Logo */}
                      <div className="mobile-logo p-15">
                        <Link href="/">
                          <Image src={logo} alt="公司Logo" />
                        </Link>
                      </div>
                      {/* 移动端菜单按钮 */}
                      <button type="button" className="navbar-toggle" onClick={setValue.toggle}>
                        <span className="icon-bar"></span>
                        <span className="icon-bar"></span>
                        <span className="icon-bar"></span>
                      </button>
                    </div>

                    <div className="navbar-collapse collapse clearfix">
                      {!onePage && <NavMenus />}

                      {onePage &&
                        <ScrollspyNav offsetTop={120} activeClass="is-active">
                          <ul className="navigation onepage clearfix two">
                            <li><a href="#home" className='text-white'>首页</a></li>
                            <li><a href="#about" className='text-white'>关于我们</a></li>
                            <li><a href="#services" className='text-white'>服务</a></li>
                            <li><a href="#contact" className='text-white'>联系我们</a></li>
                            <li><a href="#team" className='text-white'>团队</a></li>
                            <li><a href="#gallery" className='text-white'>图库</a></li>
                            <li><a href="#news" className='text-white'>新闻资讯</a></li>
                          </ul>
                        </ScrollspyNav>
                      }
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

        </div>
      </header>

      {/* 侧边抽屉菜单 */}
      <Drawer
        drawer={drawer}
        action={setValue.toggle}
        single_page={onePage}
        single_page_menu={
          <ScrollspyNav offsetTop={0} activeClass="is-active">
            <ul className="navigation onepage clearfix two">
              <li onClick={handleClick}><a href="#home">首页</a></li>
              <li onClick={handleClick}><a href="#about">关于我们</a></li>
              <li onClick={handleClick}><a href="#services">服务</a></li>
              <li onClick={handleClick}><a href="#contact">联系我们</a></li>
              <li onClick={handleClick}><a href="#team">团队</a></li>
              <li onClick={handleClick}><a href="#gallery">图库</a></li>
              <li onClick={handleClick}><a href="#news">新闻资讯</a></li>
            </ul>
          </ScrollspyNav>
        }
      />
    </>
  );
};

export default HeaderTwo;
