const defaultData = {
  hero: {
    badge: 'Open to work',
    name: '陈甘威',
    role: '全栈开发者 / Full-Stack Developer',
    description: '热爱用代码创造优雅的数字体验，\n从前端到后端，构建完整的解决方案。',
    photo: '',
  },
  about: {
    paragraphs: [
      '我是一名全栈开发者，拥有从零到一构建 Web 应用的完整经验。喜欢探索新技术，追求代码的优雅与可维护性。',
      '在前端，我熟练使用 React、Vue 等现代框架，注重用户体验和交互细节；在后端，我擅长 Node.js 和数据库设计，致力于构建高效稳定的服务架构。',
      '我相信好的代码不仅仅是能运行，更应该像诗一样优雅、像建筑一样稳固。',
    ],
    stats: [
      { number: '3+', label: '年开发经验' },
      { number: '10+', label: '完成项目' },
      { number: '∞', label: '学习热情' },
    ],
  },
  skills: {
    categories: [
      {
        title: '前端开发',
        iconKey: 'monitor',
        skills: ['HTML/CSS', 'JavaScript', 'React', 'Vue'],
      },
      {
        title: '后端开发',
        iconKey: 'server',
        skills: ['Java', 'Python', 'Node.js', 'Express'],
      },
      {
        title: '工具 & 其他',
        iconKey: 'tool',
        skills: ['C/C++', 'Git', 'Linux', 'Docker'],
      },
    ],
  },
  projects: {
    items: [
      {
        title: '电商平台',
        description: '一个功能完整的电商网站，包含商品浏览、购物车、订单管理和支付集成。支持响应式设计和暗色模式。',
        tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        github: 'https://gitee.com/chen-ganwei',
        demo: '#',
      },
      {
        title: '任务管理工具',
        description: '支持团队协作的任务管理应用，具有看板视图、实时同步、文件附件和通知系统。',
        tags: ['Vue', 'Firebase', 'Tailwind CSS'],
        github: 'https://gitee.com/chen-ganwei',
        demo: '#',
      },
      {
        title: '数据分析仪表盘',
        description: '可视化数据分析平台，支持多种图表类型、数据筛选、导出报表和实时数据更新。',
        tags: ['React', 'D3.js', 'Express', 'PostgreSQL'],
        github: 'https://gitee.com/chen-ganwei',
        demo: '#',
      },
    ],
  },
  schoolAwards: {
    title: '校园荣誉',
    items: [
      {
        title: '三等奖学金',
        org: '华南农业大学',
        date: '2025年12月',
        description: '2024-2025学年德智体美劳综合测评及评优中荣获三等奖学金',
        image: '',
      },
      {
        title: '国家励志奖学金',
        org: '国家',
        date: '2024-2025学年',
        description: '获得国家励志奖学金',
        image: '',
      },
      {
        title: '优秀学生骨干（标兵）',
        org: '华南农业大学',
        date: '2025-2026年度',
        description: '2025-2026年度华南农业大学优秀学生骨干（标兵）',
        image: '',
      },
      {
        title: '志愿服务标兵',
        org: '华南农业大学',
        date: '2025-2026年度',
        description: '2025-2026年度华南农业大学志愿服务标兵',
        image: '',
      },
      {
        title: '优秀骨干志愿者',
        org: '华南农业大学',
        date: '',
        description: '获评优秀骨干志愿者',
        image: '',
      },
    ],
  },
  techAwards: {
    title: '技术成就',
    items: [
      {
        title: '蓝桥杯程序设计竞赛三等奖',
        org: '蓝桥杯大赛组委会',
        date: '2025年5月',
        description: '第十六届蓝桥杯全国软件和信息技术专业人才大赛广东赛区 C/C++程序设计大学B组三等奖',
        image: '',
      },
      {
        title: '大学生创新创业训练计划',
        org: '华南农业大学',
        date: '2025',
        description: '基于改进深度学习的电池智能回收算法研究和实现（创新训练项目，一般项目）',
        image: '',
      },
      {
        title: '大学英语四级（CET-4）',
        org: '教育部教育考试院',
        date: '2025年6月',
        description: '全国大学英语四级考试，总分462分',
        image: '',
      },
    ],
  },
  contact: {
    email: '2115026607@qq.com',
    phone: '19731198895',
    wechatId: '',
    bio: '无论是项目合作、技术交流还是只是想打个招呼，都欢迎通过以下方式联系我。',
    socials: [
      { name: 'Gitee', url: 'https://gitee.com/chen-ganwei', iconKey: 'github' },
      { name: 'Email', url: 'mailto:2115026607@qq.com', iconKey: 'email' },
      { name: '微信', url: '#', iconKey: 'wechat' },
    ],
  },
}

export default defaultData
