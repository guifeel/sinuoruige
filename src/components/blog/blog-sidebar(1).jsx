import Link from "next/link";
import { blogData } from "@/data";

export default function BlogSidebar() {
  return (
    <div className="blog-sidebar mt-120 rmy-100">

      {/* 搜索框 */}
      <div className="widget widget-search wow fadeInUp delay-0-2s">
        <form action="#">
          <input type="text" placeholder="搜索文章或案例..." className="searchbox" required />
          <button type="submit" className="searchbutton fa fa-search"></button>
        </form>
      </div>

      {/* 最新消息 */}
      <div className="widget widget-recent-post wow fadeInUp delay-0-4s">
        <h3 className="widget-title">最新文章</h3>
        <div className="widget-news-wrap">
          {blogData.slice(0, 3).map((b, i) => (
            <div key={i} className="widget-news-item">
              <img src={b.img} alt="最新文章" />
              <div className="widget-news-content">
                <h5>
                  <Link href={'/blog-details'}>
                    {b.title.substring(0, 35)}...
                  </Link>
                </h5>
                <span className="date"><a href="#">{b.date}</a></span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 分类 */}
      <div className="widget widget-category">
        <h3 className="widget-title">文章分类</h3>
        <ul className="list-style-two">
          <li><a href="#">消防安全</a> <span>(20)</span></li>
          <li><a href="#">建筑施工</a> <span>(15)</span></li>
          <li><a href="#">电力工程</a> <span>(12)</span></li>
          <li><a href="#">设备维护</a> <span>(18)</span></li>
          <li><a href="#">项目管理</a> <span>(10)</span></li>
          <li><a href="#">案例分享</a> <span>(08)</span></li>
        </ul>
      </div>

      {/* 标签云 */}
      <div className="widget widget-tag-cloud wow fadeInUp delay-0-2s">
        <h3 className="widget-title">热门标签</h3>
        <div className="tags">
          <a href="#">火灾报警</a>
          <a href="#">灭火系统</a>
          <a href="#">高压电</a>
          <a href="#">配电室</a>
          <a href="#">建筑施工</a>
          <a href="#">安全检查</a>
          <a href="#">应急照明</a>
          <a href="#">管道安装</a>
        </div>
      </div>

      {/* 行动号召 */}
      <div className="widget widget-call-action wow fadeInUp delay-0-2s">
        <div className="call-action-widget">
          <h2>立即合作</h2>
          <p>专业消防与建筑工程服务，让您的项目安全高效推进。</p>
          <Link href={'/contact'} className="theme-btn style-five btn-circle">
            联系我们 <i className="fas fa-angle-double-right"></i>
          </Link>
        </div>
      </div>

    </div>
  )
}
