import Link from 'next/link';
import { menuData } from '../../data';

const NavMenus = () => {
  return (
    <>
      <ul className="navigation clearfix">
        {/* 主页 - 不下拉 */}
        <li className="current">
          <Link href="/">
            主页
          </Link>
        </li>

        {/* 产品中心 - 不下拉 */}
        <li>
          <Link href="/shop">
            产品中心
          </Link>
        </li>

        {/* 解决方案 */}
        <li className="dropdown">
          <a href="#">{menuData.ser_page.title}</a>
          <ul>
            {menuData.ser_page.links.map((page, i) => (
              <li key={i}>
                <Link href={page.link}>
                  {page.title}
                </Link>
              </li>
            ))}
          </ul>
        </li>

        {/* Pages 改为中文，比如“更多页面” */}
        <li className="dropdown">
          <a href="#">更多页面</a>
          <ul>
            {menuData.pages.map((page, i) => (
              <li key={i} className={`${page.dropdownItems ? "dropdown" : ''}`}>
                <Link href={page.link}>
                  {page.title}
                </Link>
                {page.dropdownItems && (
                  <ul>
                    {page.dropdownItems.map((menu, j) => (
                      <li key={j}>
                        <Link href={menu.link}>
                          {menu.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </li>

        {/* 公司动态 */}
        <li className="dropdown menu-last">
          <a href="#">{menuData.blog_page.title}</a>
          <ul>
            {menuData.blog_page.links.map((page, i) => (
              <li key={i}>
                <Link href={page.link}>
                  {page.title}
                </Link>
              </li>
            ))}
          </ul>
        </li>

        {/* 联系我们 */}
        <li>
          <Link href="/contact">
            联系我们
          </Link>
        </li>
      </ul>
    </>
  );
};

export default NavMenus;
