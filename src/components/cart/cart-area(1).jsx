'use client';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';

import useCart from '../../hooks/use-cart';
import { cartProducts, cart_product, clear_cart, decrease_quantity, remove_cart_product }
  from '../../redux/features/cart-slice';

const CartInfo = () => {
  const cartItems = useSelector(cartProducts);
  const dispatch = useDispatch();
  const { total } = useCart();
  return (
    <>
      <section className="cart-area pt-100 pb-100">
        <div className="container">
          {cartItems.length === 0 &&
            <div className='text-center'>
              <h3>您的选购清单为空</h3>
              <Link href={'/shop'} className="theme-btn mt-15">
                返回产品中心
              </Link>
            </div>
          }

          {cartItems.length > 0 && <div className="row">
            <div className="col-12">
              <div className="table-content table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th className="product-thumbnail">产品图片</th>
                      <th className="cart-product-name">器件型号</th>
                      <th className="product-price">单价</th>
                      <th className="product-quantity">订购数量</th>
                      <th className="product-subtotal">金额小计</th>
                      <th className="product-remove">移除</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map((item, i) => (
                      <tr key={i}>
                        <td className="product-thumbnail">
                          <Link href={`/shop-details/${item.id}`}>
                            <img src={item.img} alt="cart-img" />
                          </Link>
                        </td>
                        <td className="product-name">
                          <Link href={`/shop-details/${item.id}`}>{item.title}</Link>
                        </td>
                        <td className="product-price">
                          <span className="amount">{item.price !== 'free' && '¥'} {item.price}</span>
                        </td>

                        <td className="product-quantity text-center">
                          <div className="product-quantity mt-10 mb-10">
                            <div className="product-quantity-form">
                              <form onSubmit={(e) => e.preventDefault()}>
                                <button
                                  onClick={() => dispatch(decrease_quantity(item))}
                                  className="cart-minus"
                                >
                                  <i className="fa fa-minus"></i>
                                </button>
                                <input
                                  className="cart-input"
                                  onChange={(e) => e.target.value}
                                  value={item.quantity}
                                  type="text"
                                />
                                <button
                                  onClick={() => dispatch(cart_product(item))}
                                  className="cart-plus"
                                >
                                  <i className="fa fa-plus"></i>
                                </button>
                              </form>
                            </div>
                          </div>
                        </td>
                        <td className="product-subtotal">
                          <span className="amount">
                            {item.price === 'free' ? '免费' : `¥${item.quantity * item.price}`}
                          </span>
                        </td>
                        <td
                          onClick={() => dispatch(remove_cart_product(item))}
                          className="product-remove"
                        >
                          <button><i className="fa fa-times"></i></button>
                        </td>
                      </tr>
                    ))}

                  </tbody>
                </table>
              </div>
              <div className="row">
                <div className="col-12">
                  <div className="coupon-all">
                    <div className="coupon d-sm-flex align-items-center">
                      <input
                        required
                        id="coupon_code"
                        className="input-text"
                        name="coupon_code"
                        defaultValue=""
                        placeholder="输入采购折扣码"
                        type="text"
                      />
                      <button className="theme-btn" name="apply_coupon" type="submit">
                        使用折扣
                      </button>
                    </div>
                    <div className="coupon2">
                      <button
                        onClick={() => dispatch(clear_cart())}
                        className="theme-btn"
                        name="update_cart"
                        type="button"
                      >
                        清空清单
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-md-5 ml-auto">
                  <div className="cart-page-total">
                    <h2>采购清单总计</h2>
                    <ul className="mb-20">
                      <li>小计 <span>¥{total}</span></li>
                      <li>总计 <span>¥{total}</span></li>
                    </ul>
                    <Link href="/checkout" className="theme-btn">
                      提交采购申请
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>}
        </div>
      </section>
    </>
  );
};

export default CartInfo;
