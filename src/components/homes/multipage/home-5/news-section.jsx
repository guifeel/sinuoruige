import React from 'react';
import { blogData } from '@/data';
import BlogItem from '@/components/blog/blog-item';

const NewsSection = () => {
  const blogItems = blogData.filter(i => i.home_5)
  return (
    <>
      <section className="news-section pt-115 rpt-95 pb-75 rpb-55" id="news">
        <div className="container">
          <div className="section-title text-center mb-55">
            <span className="sub-title">公司动态</span>
            <h2>最新资讯</h2>
          </div>
          <div className="row justify-content-center">
            {blogItems.map((item) => (
              <BlogItem key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default NewsSection;