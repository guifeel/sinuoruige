'use client';
import React, { useState } from 'react'
import { useSelector } from 'react-redux';

import useProducts from '../../hooks/use-products';
import ShopItems from './shop-items';
import { selectProducts } from '../../redux/features/product-slice';
import ShopSidebar from './shop-sidebar';

export default function ShopArea() {
  const { products, setProducts } = useProducts();
  const [showing, setShowing] = useState(0);
  // 所有产品
  const allProducts = useSelector(selectProducts);

  // 排序处理
  const handleChange = (e) => {
    switch (e.target.value) {
      case '默认排序':
        return setProducts(allProducts)
      case '按最新排序':
        return setProducts(allProducts.filter(p => p.latest))
      case '最早产品':
        return setProducts(allProducts.filter(p => p.older_product))
      case '价格从高到低':
        const highToLowProducts = allProducts.slice().sort((a, b) => parseFloat(b.price) - parseFloat(a.price))
        return setProducts(highToLowProducts)
      case '价格从低到高':
        const LowToHighProducts = allProducts.slice().sort((a, b) => parseFloat(a.price) - parseFloat(b.price))
        return setProducts(LowToHighProducts)
      default:
        return setProducts(allProducts)
    }
  }

  // 搜索处理
  const handleSearchChange = e => {
    const searchingProducts = allProducts.filter(p => p.title.toLowerCase()
      .includes(e.target.value.toLowerCase()))
    setProducts(searchingProducts)
  }

  return (
    <>
      <section className="shop-page-area pb-110">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="shop-grid-content pt-120 rpt-100 rpb-70">

                <div className="shop-shorter mb-40">
                  <div className="sort-text">
                    <span>显示 1-{showing} 条，共 {allProducts.length} 条结果</span>
                  </div>
                  <div className="products-dropdown">
                    <select onChange={handleChange}>
                      <option defaultValue="default">默认排序</option>
                      <option defaultValue="new">按最新排序</option>
                      <option defaultValue="old">最早产品</option>
                      <option defaultValue="hight-to-low">价格从高到低</option>
                      <option defaultValue="low-to-high">价格从低到高</option>
                    </select>
                  </div>
                </div>

                <div className="row">
                  <ShopItems itemsPerPage={6} items={products} setShowing={setShowing} />
                </div>

              </div>
            </div>
            <div className="col-lg-4 col-sm-9">
              <ShopSidebar handleSearchChange={handleSearchChange} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
