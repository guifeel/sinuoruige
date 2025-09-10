import React from 'react';
import Link from 'next/link';

const NextPrevPost = () => {
  return (
    <div className="next-prev-post">
      <div className="container">
        <div className="next-prev-wrap">
          <Link href="/portfolio-details" className="prev-post">
            <i className="fas fa-arrow-left"></i>
            <span>上一页</span>
          </Link>
          <Link href="/portfolio-details" className="prev-post">
            <span>下一页</span>
            <i className="fas fa-arrow-right"></i>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NextPrevPost;