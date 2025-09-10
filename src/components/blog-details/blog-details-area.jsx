import Link from "next/link";
import { blogData } from "@/data";
import { SocialLinksOne } from "../../layout/social-links";
import BlogSidebar from "../blog/blog-sidebar";
import BlogDetailsForm from "../forms/blog-details-form";

const BlogDetailsArea = ({ item }) => {
  const blogItem = blogData.filter((b) => b.blog_standard)[0];

  return (
    <>
      <section className="blog-details-area bg-lighter">
        <div className="container">
          <div className="row">
            {/* 博客正文 */}
            <div className="col-lg-8">
              <div className="blog-details-content pt-120 rpt-100 pb-95 rpb-75 pr-15 rpr-0">

                {/* 博客封面图片 */}
                <div className="image">
                  <img
                    src={item.img ? item.img : blogItem.img}
                    alt="博客封面"
                  />
                </div>

                {/* 博客信息头部 */}
                <div className="blog-header">
                  <ul className="post-meta-item mr-15">
                    <li>
                      <i className="far fa-user"></i>
                      <a href="#" rel="bookmark">
                        作者：张伟（消防工程师）
                      </a>
                    </li>
                    <li>
                      <i className="fas fa-calendar-alt"></i>
                      <a href="#">发布时间：2025年9月10日</a>
                    </li>
                  </ul>
                  <div className="social-style-one">
                    <span>分享到：</span>
                    {item?.social_links?.map((social, i) => (
                      <a
                        key={i}
                        href={social.link}
                        target={social.target ? social.target : "_blank"}
                      >
                        <i className={social.icon}></i>
                      </a>
                    ))}
                  </div>
                </div>

                {/* 博客标题和内容 */}
                <h3>{item.title || "消防安全与电力工程实践指南"}</h3>
                <p>
                  本文将解析消防与电力工程项目中常见的安全问题与施工要点，帮助企业和工程师提升现场管理与施工质量。
                </p>
                <p>
                  通过案例分析和标准规范介绍，您将掌握火灾报警系统、配电室建设、高压电线路安全施工等关键知识。
                </p>

                {/* 引用内容 */}
                <blockquote>
                  “安全是工程的生命线，消防与电力施工必须严守标准，确保零事故。”
                  <span className="author">—— 李明（安全主管）</span>
                </blockquote>

                {/* 博客底部标签与分享 */}
                <div className="blog-footer mb-40">
                  <div className="popular-tags mb-15">
                    <b>热门标签 :</b>{" "}
                    <a href="#">消防安全</a> <a href="#">电力工程</a>{" "}
                    <a href="#">施工管理</a>
                  </div>
                  <div className="social-style-two">
                    <span>分享：</span>
                    <SocialLinksOne />
                  </div>
                </div>

                {/* 上一篇/下一篇文章 */}
                <div className="row">
                  <div className="col-sm-6">
                    <Link href="/blog-details" className="next-prev-blog">
                      <h4>火灾报警系统安装注意事项</h4>
                    </Link>
                  </div>
                  <div className="col-sm-6">
                    <Link href="/blog-details" className="next-prev-blog">
                      <h4>高压电线路安全施工指南</h4>
                    </Link>
                  </div>
                </div>

                {/* 评论区 */}
                <div className="comments-wrap mt-55">
                  <h3 className="comment-title mb-55">用户评论</h3>

                  <div className="comment-item">
                    <div className="author-image">
                      <img
                        src="/assets/images/news/comment-author-1.jpg"
                        alt="评论用户"
                      />
                    </div>
                    <div className="comment-details">
                      <div className="name-date">
                        <h5>王小明</h5>
                        <span className="date">2025年9月10日</span>
                      </div>
                      <p>文章内容很专业，对施工安全很有帮助。</p>
                      <a href="#" className="reply">
                        回复
                      </a>
                    </div>
                  </div>

                  <div className="comment-item child-comment">
                    <div className="author-image">
                      <img
                        src="/assets/images/news/comment-author-2.jpg"
                        alt="评论用户"
                      />
                    </div>
                    <div className="comment-details">
                      <div className="name-date">
                        <h5>李晓红</h5>
                        <span className="date">2025年9月10日</span>
                      </div>
                      <p>案例分析很详细，让我对消防工程施工有了新认识。</p>
                      <a href="#" className="reply">
                        回复
                      </a>
                    </div>
                  </div>

                  <div className="comment-item">
                    <div className="author-image">
                      <img
                        src="/assets/images/news/comment-author-3.jpg"
                        alt="评论用户"
                      />
                    </div>
                    <div className="comment-details">
                      <div className="name-date">
                        <h5>张强</h5>
                        <span className="date">2025年9月10日</span>
                      </div>
                      <p>文章实用，学习到了消防与电力施工的关键要点。</p>
                      <a href="#" className="reply">
                        回复
                      </a>
                    </div>
                  </div>
                </div>

                {/* 评论表单 */}
                <div className="comment-form-wrap mt-60">
                  <h3 className="comment-title mb-55">发表评论</h3>
                  <BlogDetailsForm />
                </div>
              </div>
            </div>

            {/* 侧边栏 */}
            <div className="col-lg-4 col-sm-9">
              <BlogSidebar />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogDetailsArea;
