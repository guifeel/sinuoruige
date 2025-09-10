'use client';
import React, { useState } from 'react';

const CouponArea = () => {
  const [checkoutLogin, setCheckoutLogin] = useState(false);
  const [checkoutCoupon, setCheckoutCoupon] = useState(false);
  return (
    <>
      <section className="coupon-area pt-100 pb-30">
        <div className="container">
          <div className="row">
            {/* 登录区域 */}
            <div className="col-md-6">
              <div className="coupon-accordion">
                <h3>
                  已有账户？
                  <span onClick={() => setCheckoutLogin(!checkoutLogin)} id="showlogin">
                    点击这里登录
                  </span>
                </h3>
                {checkoutLogin && <div id="checkout-login" className="coupon-content">
                  <div className="coupon-info">
                    <p className="coupon-text">
                      如果您已有企业账户，请登录后再提交采购申请。
                    </p>
                    <form onSubmit={e => e.preventDefault()}>
                      <p className="form-row-first">
                        <label>用户名或邮箱 <span className="required">*</span></label>
                        <input type="text" />
                      </p>
                      <p className="form-row-last">
                        <label>密码 <span className="required">*</span></label>
                        <input type="password" />
                      </p>
                      <p className="form-row">
                        <button className="theme-btn" type="submit">登录</button>
                        <label>
                          <input type="checkbox" />
                          记住我
                        </label>
                      </p>
                      <p className="lost-password">
                        <a href="#">忘记密码？</a>
                      </p>
                    </form>
                  </div>
                </div>}
              </div>
            </div>

            {/* 优惠券区域 */}
            <div className="col-md-6">
              <div className="coupon-accordion">
                <h3>
                  有折扣码？
                  <span onClick={() => setCheckoutCoupon(!checkoutCoupon)} id="showcoupon">
                    点击输入折扣码
                  </span>
                </h3>
                {checkoutCoupon && <div id="checkout_coupon" className="coupon-checkout-content">
                  <div className="coupon-info">
                    <form onSubmit={e => e.preventDefault()}>
                      <p className="checkout-coupon">
                        <input type="text" placeholder="输入折扣码" />
                        <button className="theme-btn" type="submit">使用折扣</button>
                      </p>
                    </form>
                  </div>
                </div>}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CouponArea;
