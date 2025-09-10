'use client';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import useCart from '@/hooks/use-cart';
import { cartProducts } from '../../redux/features/cart-slice';

const countries = ['中国', '美国', '德国', '日本', '新加坡', '印度', '巴西', '澳大利亚'];

const payment_accordion = [
  {
    id: 'headingOne',
    target: 'collapseOne',
    title: '银行转账',
    desc: "请将采购款项直接汇入我们的企业账户。请务必在备注中填写订单编号。确认到账后，我们将安排发货。",
    show: true,
  },
  {
    id: 'headingTwo',
    target: 'collapseTwo',
    title: '支票支付',
    desc: "请将支票寄送至：XX公司，XX街道，XX城市，XX省份，邮编XXXXXX。",
  },
  {
    id: 'headingThree',
    target: 'collapseThree',
    title: '支付宝 / 信用卡',
    desc: "您可以通过 支付宝 支付，如果没有 支付宝 账户，也可使用信用卡付款。",
  },
]

const CheckoutArea = () => {
  const [createAccount, setCreateAccount] = useState(false);
  const [shipBox, setShipBox] = useState(false);
  const cartItems = useSelector(cartProducts);
  const { total } = useCart();
  return (
    <section className="checkout-area pb-70">
      <div className="container">
        <form onSubmit={e => e.preventDefault()}>
          <div className="row">
            {/* 开票与收货信息 */}
            <div className="col-lg-6">
              <div className="checkbox-form">
                <h3>开票与收货信息</h3>
                <div className="row">
                  <div className="col-md-12">
                    <div className="country-select">
                      <label>国家/地区 <span className="required">*</span></label>
                      <select>
                        {countries.map((country, index) => (
                          <option key={index}>{country}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <InputBox col='col-md-6' label={'联系人姓名'} placeholder="请输入联系人姓名" />
                  <InputBox col='col-md-6' label={'公司名称'} placeholder="请输入公司名称" required={true} />
                  <InputBox label={'街道地址'} placeholder="请输入街道地址" />
                  <InputBox required={false} placeholder="楼层/单元/房间号（可选）" />
                  <InputBox label={'城市'} placeholder="请输入城市" />
                  <InputBox col='col-md-6' label={'省/州'} placeholder="请输入省份" />
                  <InputBox col='col-md-6' label={'邮编'} placeholder="请输入邮编" />
                  <InputBox col='col-md-6' type='email' label={'邮箱'} placeholder="请输入邮箱" />
                  <InputBox col='col-md-6' label={'联系电话'} placeholder="请输入联系电话" />

                  <div className="col-md-12">
                    <div className="checkout-form-list create-acc">
                      <input id="cbox" type="checkbox" onClick={() => setCreateAccount(!createAccount)} />
                      <label>需要创建企业账户？</label>
                    </div>
                    {createAccount && <div id="cbox_info" className="checkout-form-list create-account">
                      <p>您可以通过创建账户来保存采购信息，方便下次快速下单。</p>
                      <label>设置账户密码 <span className="required">*</span></label>
                      <input type="password" placeholder="请输入密码" />
                    </div>}
                  </div>
                </div>

                {/* 其他收货地址 */}
                <div className="different-address">
                  <div className="ship-different-title">
                    <h3>
                      <label>是否需要发往其他地址？</label>
                      <input onClick={() => setShipBox(!shipBox)} id="ship-box" type="checkbox" />
                    </h3>
                  </div>
                  {shipBox && <div id="ship-box-info">
                    <div className="row">
                      <InputBox label={'收货人姓名'} placeholder="请输入收货人姓名" />
                      <InputBox label={'收货地址'} placeholder="请输入详细地址" />
                      <InputBox col='col-md-6' label={'联系电话'} placeholder="请输入联系电话" />
                    </div>
                  </div>}
                  <div className="order-notes">
                    <div className="checkout-form-list">
                      <label>采购备注</label>
                      <textarea id="checkout-mess" cols="30" rows="5"
                        placeholder="填写与本次采购相关的特殊要求，例如开票抬头、交付周期等。"></textarea>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 订单信息 */}
            <div className="col-lg-6">
              <div className="your-order mb-30">
                <h3>采购清单</h3>
                <div className="your-order-table table-responsive">
                  <table>
                    <thead>
                      <tr>
                        <th className="product-name">器件型号</th>
                        <th className="product-total text-end">金额</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cartItems.map((item, index) => (
                        <tr key={index} className="cart_item">
                          <td className="product-name">
                            {item.title} <strong className="product-quantity"> × {item.quantity}</strong>
                          </td>
                          <td className="product-total text-end">
                            <span className="amount">¥{item.price}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="cart-subtotal">
                        <th>小计</th>
                        <td className='text-end'><span className="amount">¥{total}</span></td>
                      </tr>
                      <tr className="order-total">
                        <th>总计</th>
                        <td className='text-end'><strong><span className="amount">¥{total}</span></strong></td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                {/* 支付方式 */}
                <div className="payment-method">
                  <div className="accordion" id="accordionExample">
                    {payment_accordion.map((item, index) => (
                      <div key={index} className="card">
                        <div className="card-header" id={item.id}>
                          <h5 className="mb-0">
                            <button className={`btn-link ${item.show ? '' : 'collapsed'}`}
                              type="button" data-bs-toggle="collapse"
                              data-bs-target={`#${item.target}`} aria-expanded="true"
                              aria-controls={`${item.target}`}>
                              {item.title}
                            </button>
                          </h5>
                        </div>

                        <div id={`${item.target}`} className={`collapse ${item.show ? 'show' : ''}`}
                          aria-labelledby={item.id} data-bs-parent="#accordionExample">
                          <div className="card-body">
                            {item.desc}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="order-button-payment mt-20">
                    <button type="submit" className="theme-btn text-center">提交采购申请</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default CheckoutArea;


// 统一输入框
const InputBox = ({ col = 'col-md-12', required = true, label, type = 'text', placeholder }) => {
  return (
    <div className={col}>
      <div className="checkout-form-list">
        {label && <label>{label} {required && <span className="required">*</span>}</label>}
        <input required={required} type={type} placeholder={placeholder} />
      </div>
    </div>
  )
}
