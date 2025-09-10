'use client';
import React, { useState } from 'react';
import Rating from 'react-rating';
import Slider from 'react-slick';
import { useSelector, useDispatch } from 'react-redux';
import Link from 'next/link';

import { selectProducts } from '../../redux/features/product-slice';
import ShopSidebar from '../shop/shop-sidebar';
import { cartProducts, cart_product } from '../../redux/features/cart-slice';
import ShopDetailsForm from '../forms/shop-details-form';

const settings = {
  dots: false,
  infinite: true,
  autoplay: false,
  arrows: false,
  speed: 1000,
  slidesToShow: 1,
  slidesToScroll: 1,
};
const settingTwo = {
  dots: true,
  infinite: true,
  autoplay: false,
  autoplaySpeed: 2000,
  arrows: false,
  speed: 1000,
  focusOnSelect: true,
  slidesToShow: 3,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 575,
      settings: {
        slidesToShow: 2,
      }
    }
  ]
};

// 数量输入处理
const handleCountChange = e => {
  console.log(Number(e.target.value))
}

const ShopDetailsArea = ({ product }) => {
  const [nav1, setNav1] = useState();
  const [nav2, setNav2] = useState();
  const allProducts = useSelector(selectProducts);
  const cartItems = useSelector(cartProducts);
  const selectedItems = cartItems.find(item => item.title === product.title);
  const dispatch = useDispatch();

  return (
    <>
      <section className="shop-details-area py-120 rpy-100">
        <div className="container">
          <div className="row">
            {/* 左侧产品详情 */}
            <div className="col-lg-8">
              <div className="shop-details-content">
                <div className="row">
                  {/* 产品图片 + 缩略图 */}
                  <div className="col-md-6">
                    <div className="product-gallery">
                      <Slider {...settings} asNavFor={nav2} ref={(slider) => setNav1(slider)} >
                        {product?.related_images?.map((item, i) => (
                          <a key={i} href="#" className="product-image-preview">
                            <img src={item} alt="产品预览" className='w-100' />
                          </a>
                        ))}
                      </Slider>
                    </div>
                    <div className="product-thumb py-10 mb-40">
                      <Slider {...settingTwo} asNavFor={nav1} ref={(slider) => setNav2(slider)}>
                        {product?.related_images?.map((img, i) => (
                          <div key={i} className="product-thumb-item">
                            <img src={img} alt="缩略图" />
                          </div>
                        ))}
                      </Slider>
                    </div>
                  </div>

                  {/* 产品介绍 */}
                  <div className="col-md-6">
                    <div className="descriptions mb-50">
                      <h2>{product.title}</h2>
                      <div className="rating-review d-flex align-items-center mb-10">
                        <div className="rating mr-5">
                          <Rating
                            fullSymbol="fas fa-star"
                            emptySymbol="far fa-star"
                            initialRating={product.rating}
                            readonly
                          />
                        </div>
                        <a href="#">({product.review} 条用户评价)</a>
                      </div>
                      <span className="shop-price">
                        <b className="price">￥{product.price}</b>
                        {' '}
                        {product.old_price && <del><span className="price">￥{product.old_price}</span></del>}
                      </span>
                      <p>{product.desc}</p>

                      <form onSubmit={e => e.preventDefault()} className="add-to-cart mr-10 mb-25">
                        <input
                          onChange={handleCountChange}
                          type="text"
                          value={selectedItems?.quantity ? selectedItems?.quantity : 0}
                          required
                        />
                        <button
                          onClick={() => dispatch(cart_product(product))}
                          type="submit"
                          className="theme-btn"
                        >
                          添加到购物车
                        </button>
                      </form>

                      <ul className="product-meta">
                        <li>分类: <a href="#">电力设备</a></li>
                        <li>标签: <a href="#">消防</a> <a href="#">运维</a></li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* 详情/评价 Tab */}
                <ul className="nav product-information-tab mb-30">
                  <li><a href="#details" data-bs-toggle="tab" className="active show">产品详情</a></li>
                  <li><a href="#review" data-bs-toggle="tab">用户评价 (1)</a></li>
                </ul>
                <div className="tab-content mb-85">
                  <div className="tab-pane active fade show" id="details">
                    <h2>产品详情</h2>
                    <p>{product.desc}</p>
                    <p>{product.desc_2}</p>
                  </div>
                  <div className="tab-pane fade" id="review">
                    <h2>1 条关于 {product.title} 的评价</h2>
                    <div className="review-item mb-55 pt-10">
                      <div className="reviewer-img">
                        <img src="/assets/images/shop/reviewer-1.png" alt="评价者头像" />
                      </div>
                      <div className="reviewer-review">
                        <div className="reviewer-header">
                          <h6>张翼德</h6>
                          <span className="date">2024年12月1日</span>
                          <div className="ratings">
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                          </div>
                        </div>
                        <p>产品质量很好，安装方便，适合电力运维和消防安全应用。</p>
                        <a href="#" className="reply">回复</a>
                      </div>
                    </div>
                    <ShopDetailsForm />
                  </div>
                </div>

                {/* 相关产品 */}
                <div className="section-title mb-45">
                  <h2>相关产品</h2>
                </div>
                <div className="row">
                  {allProducts.slice(0, 3).map((item, i) => (
                    <div key={i} className="col-md-4 col-6 col-small">
                      <div className="product-item">
                        <div className="image">
                          <img src={item.img} alt="产品图片" />
                          <button
                            onClick={() => dispatch(cart_product(item))}
                            className="theme-btn style-six"
                          >
                            加入购物车
                          </button>
                        </div>
                        <div className="title-price">
                          <h5>
                            <Link href={`/shop-details/${item.id}`}>
                              {item.title}
                            </Link>
                          </h5>
                          <span className="shop-price">
                            <b className="price">￥{item.price}</b>
                            {' '}
                            {item.old_price && <del><span className="price">￥{item.old_price}</span></del>}
                          </span>
                        </div>
                        <div className="rating">
                          <Rating
                            fullSymbol="fas fa-star"
                            emptySymbol="far fa-star"
                            initialRating={item.rating}
                            readonly
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>

            {/* 右侧侧边栏 */}
            <div className="col-lg-4 col-sm-9">
              <ShopSidebar />
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default ShopDetailsArea;
