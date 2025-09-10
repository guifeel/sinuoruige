'use client';
import Image from 'next/image';
import ScrollspyNav from 'react-scrollspy-navigation';
import Link from 'next/link';

import useSticky from '@/hooks/use-sticky';
import logo from '@/assets/images/logos/logo-black.png';
import NavMenus from './nav-menus';
import Drawer from '@/components/common/Drawer';
import useToggle from '@/hooks/useToggle';

const HeaderSeven = ({ onePage = false }) => {
  const { headerSticky } = useSticky();
  const [drawer, setValue] = useToggle();
  const handleClick = () => {
    setValue.toggle()
  }
  return (
    <>
      <header className={`main-header header-seven ${headerSticky ? 'fixed-header' : ''}`}>
        {/* Header-Upper */}
        <div className="header-upper">
          <div className="container-fluid clearfix">
            <div className="header-inner d-flex align-items-center">
              <div className="logo-outer">
                <div className="logo">
                  <Link href="/">
                    <Image src={logo} alt="网站Logo" />
                  </Link>
                </div>
              </div>

              <div className="nav-outer clearfix d-flex align-items-center">
                {/* 主导航菜单 */}
                <nav className="main-menu navbar-expand-lg">
                  <div className="navbar-header">
                    <div className="mobile-logo py-15">
                      <Link href="/">
                        <Image src={logo} alt="网站Logo" />
                      </Link>
                    </div>

                    {/* 移动端菜单切换按钮 */}
                    <button type="button" className="navbar-toggle" onClick={setValue.toggle}>
                      <span className="icon-bar"></span>
                      <span className="icon-bar"></span>
                      <span className="icon-bar"></span>
                    </button>
                  </div>

                  <div className="navbar-collapse collapse clearfix">
                    {/* 非单页模式 */}
                    {!onePage && <NavMenus />}
                    {/* 单页滚动高亮导航 */}
                    {onePage && <ScrollspyNav offsetTop={100} activeClass="is-active">
                      <ul className="navigation onepage clearfix">
                        <li><a href="#home">首页</a></li>
                        <li><a href="#about">关于我们</a></li>
                        <li><a href="#services">服务</a></li>
                        <li><a href="#faq">常见问题</a></li>
                        <li><a href="#pricing">价格</a></li>
                        <li><a href="#testimonial">客户评价</a></li>
                        <li><a href="#blog">博客</a></li>
                      </ul>
                    </ScrollspyNav>}
                  </div>
                </nav>

                {/* 联系电话 */}
                <div className="header-number">
                  <i className="fas fa-phone-alt"></i>
                  <div className="number-content">
                    <span>联系我们</span>
                    <a href="tel:+1223558656">+12 235 586 56</a>
                  </div>
                </div>

                {/* 按钮 */}
                <div className="menu-btn">
                  <a href="#" className="theme-btn style-eight">
                    免费试用 <i className="fas fa-long-arrow-alt-right"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* End Header Upper */}
      </header>

      {/* 移动端抽屉菜单 */}
      <Drawer
        drawer={drawer}
        action={setValue.toggle}
        single_page={onePage}
        home_seven={true}
        single_page_menu={
          <ScrollspyNav offsetTop={100} activeClass="is-active">
            <ul className="navigation onepage clearfix">
              <li onClick={handleClick}><a href="#home">首页</a></li>
              <li onClick={handleClick}><a href="#about">关于我们</a></li>
              <li onClick={handleClick}><a href="#services">服务</a></li>
              <li onClick={handleClick}><a href="#faq">常见问题</a></li>
              <li onClick={handleClick}><a href="#pricing">价格</a></li>
              <li onClick={handleClick}><a href="#testimonial">客户评价</a></li>
              <li onClick={handleClick}><a href="#blog">博客</a></li>
            </ul>
          </ScrollspyNav>
        }
      />
    </>
  );
};

export default HeaderSeven;
