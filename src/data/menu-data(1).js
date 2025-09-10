// menu.js
module.exports = {
  homes: [
    {
      title: '多页面演示',
      links: [
        { title: '首页一', link: '/' },
        { title: '首页二', link: '/home-2' },
        { title: '首页三', link: '/home-3' },
      ]
    },
    {
      title: '单页演示',
      links: [
        { title: '首页一', link: '/home-1-one-page' },
        { title: '首页二', link: '/home-2-one-page' },
      ]
    },
  ],
  about_page: {
    title: '产品中心',
    links: [
      { link: '/about', title: '关于我们' },
    ]
  },
  ser_page: {
    title: '解决方案',
    links: [
      { link: '/services', title: '消防系统监控' },
      { link: '/services-2', title: '电力运维管理' },
      { link: '/services-3', title: '智能报警系统' },
      { link: '/services-4', title: '能源与碳资产分析' },
      { link: '/service-details', title: '解决方案详情' },
    ]
  },
  pages: [
    { link: '/counter', title: '计数器页面' },
    {
      link: '#', title: '商城页面',
      dropdownItems: [
        { link: '/shop', title: '商城' },
        { link: '/cart', title: '购物车' },
        { link: '/checkout', title: '结算' },
        { link: '/shop-details', title: '商品详情' },
      ]
    },
    {
      link: '#', title: '作品集',
      dropdownItems: [
        { link: '/portfolio', title: '作品集一' },
        { link: '/portfolio-2', title: '作品集二' },
        { link: '/portfolio-3', title: '作品集三' },
        { link: '/portfolio-details', title: '作品详情' },
      ]
    },
    {
      link: '#', title: '团队成员',
      dropdownItems: [
        { link: '/team-1', title: '团队一' },
        { link: '/team-2', title: '团队二' },
        { link: '/team-single', title: '成员详情' },
      ]
    },
    {
      link: '#', title: '价格',
      dropdownItems: [
        { link: '/pricing', title: '价格一' },
        { link: '/pricing-2', title: '价格二' },
      ]
    },
    {
      link: '#', title: '客户评价',
      dropdownItems: [
        { link: '/testimonial', title: '评价一' },
        { link: '/testimonial-2', title: '评价二' },
      ]
    },
    { link: '/404', title: '404错误页' },
  ],
  mega_menus: [], // 暂时空
  blog_page: {
    title: '公司动态',
    links: [
      { link: '/blog', title: '动态列表' },
      { link: '/blog-details', title: '动态详情' },
    ]
  },
}
