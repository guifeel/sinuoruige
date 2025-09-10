module.exports = [
  {
    id: 1,
    img: '/assets/images/shop/product-1.jpg',
    title: '电气防火限流保护器',
    rating: 5,
    price: 100,
    review: 1,
    desc: '用于电气线路限流防护，降低火灾隐患。',
    desc_2: '通过实时限流与过载保护，有效避免电气故障引发火灾，保障配电系统安全运行。',
    latest: true,
    category: 'protector',
    tags: ['电气', '防火'],
    related_images: [
      '/assets/images/shop/product-1.jpg',
      '/assets/images/shop/product-2.jpg',
      '/assets/images/shop/product-3.jpg',
      '/assets/images/shop/product-4.jpg',
    ],
    reviews: [
      {
        name: '张伟',
        date: '7 Jan, 2022',
        msg: '安装方便，保护效果明显，提升了安全性。'
      }
    ]
  },
  {
    id: 2,
    img: '/assets/images/shop/product-2.jpg',
    title: '综合电力监控仪',
    rating: 5,
    price: 50,
    old_price: 100,
    review: 1,
    desc: '实时监测电力参数，保障系统稳定。',
    desc_2: '支持电压、电流、功率等多维度监控，集成报警功能，方便电力运维管理与能效分析。',
    older_product: true,
    category: 'monitor',
    tags: ['电力', '监控'],
    related_images: [
      '/assets/images/shop/product-2.jpg',
      '/assets/images/shop/product-3.jpg',
      '/assets/images/shop/product-4.jpg',
      '/assets/images/shop/product-5.jpg',
    ],
    reviews: [
      {
        name: '李娜',
        date: '7 Jan, 2022',
        msg: '数据准确，显示清晰，适合现场监控使用。'
      }
    ]
  },
  {
    id: 3,
    img: '/assets/images/shop/product-3.jpg',
    title: '无功控制补偿器',
    rating: 4,
    price: 120,
    review: 1,
    desc: '提升电能利用率，降低无功损耗。',
    desc_2: '通过自动投切电容补偿装置，改善功率因数，节能降耗，提升电网运行效率与稳定性。',
    latest: true,
    category: 'compensator',
    tags: ['电力', '节能'],
    related_images: [
      '/assets/images/shop/product-3.jpg',
      '/assets/images/shop/product-4.jpg',
      '/assets/images/shop/product-5.jpg',
      '/assets/images/shop/product-6.jpg',
    ],
    reviews: [
      {
        name: '王强',
        date: '7 Jan, 2022',
        msg: '补偿效果好，电网运行更稳定。'
      }
    ]
  },
  {
    id: 4,
    img: '/assets/images/shop/product-4.jpg',
    title: '输入输出模块',
    rating: 3,
    price: 150,
    old_price: 100,
    review: 1,
    desc: '适配消防与电力系统的信号接口模块。',
    desc_2: '用于采集和传输开关量、模拟量信号，兼容多种控制系统，保证运行的可靠性与灵活性。',
    older_product: true,
    category: 'module',
    tags: ['电力', '消防'],
    related_images: [
      '/assets/images/shop/product-4.jpg',
      '/assets/images/shop/product-5.jpg',
      '/assets/images/shop/product-6.jpg',
      '/assets/images/shop/product-7.jpg',
    ],
    reviews: [
      {
        name: '赵敏',
        date: '7 Jan, 2022',
        msg: '接口丰富，兼容性强，安装使用方便。'
      }
    ]
  },
  {
    id: 5,
    img: '/assets/images/shop/product-5.jpg',
    title: '防火门监控器',
    rating: 3,
    price: 160,
    old_price: 110,
    review: 1,
    desc: '实时监测防火门状态，保障消防安全。',
    desc_2: '支持门状态采集、异常报警与远程监控，广泛应用于楼宇消防系统，提升应急响应效率。',
    latest: true,
    category: 'monitor',
    tags: ['消防', '安全'],
    related_images: [
      '/assets/images/shop/product-5.jpg',
      '/assets/images/shop/product-6.jpg',
      '/assets/images/shop/product-7.jpg',
      '/assets/images/shop/product-8.jpg',
    ],
    reviews: [
      {
        name: '陈浩',
        date: '7 Jan, 2022',
        msg: '监控精准，报警及时，维护了消防安全。'
      }
    ]
  },
];
