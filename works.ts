// 作品集数据（双语）。5 大板块 → 点击展开作品详情。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

export const WORKS: Record<'zh' | 'en', WorksLang> = {
  zh: {
    title: 'Projects & Experiments',
    closeLabel: '返回',
    openLabel: '查看项目',
    hint: '继续下滑',
    awardsLabel: '阶段',
    visitLabel: '访问项目',
    detailPlaceholder: '项目介绍',
    phImageLabel: '图片 / 视频',
    phButtonLabel: '项目链接',
    countLabel: (n) => `${n} 个项目`,
    sections: [
      {
        id: 'product',
        no: '01',
        title: 'Digital Lollipop',
        tagline: '探索感官体验与无糖甜味感知',
        items: [{ name: 'Digital Lollipop · Concept v0.1', meta: '早期概念 / 3D 构想', slug: 'digital-lollipop' }],
        footer: '概念研究 · 产品思考 · 交互技术',
      },
      {
        id: 'maker',
        no: '02',
        title: 'Protected Money Boxes',
        tagline: '让预算从计划变成系统',
        items: [{ name: 'Purpose-based wallet concept', meta: '金融科技 / 产品构想', slug: 'money-boxes' }],
        footer: '金融素养 · 预算管理 · 产品设计',
      },
      {
        id: 'graphics',
        no: '03',
        title: 'EasyATG / SECA',
        tagline: '能源、农业与产品探索',
        items: [{ name: 'Solar energy & conservation concepts', meta: '早期探索 / 网站方向', slug: 'easyatg' }],
        footer: '可持续发展 · 产品探索 · 数字展示',
      },
      {
        id: 'ad',
        no: '04',
        title: 'Learning in Public',
        tagline: '从科学问题到可解释的想法',
        items: [{ name: 'Independent study notes', meta: '持续学习 / 跨学科研究', slug: 'learning' }],
        footer: '物理 · 化学 · 生物 · 人工智能',
      },
    ],
  },
  en: {
    title: 'Projects & Experiments',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Stage',
    visitLabel: 'Visit project',
    detailPlaceholder: 'Project overview',
    phImageLabel: 'Image / Video',
    phButtonLabel: 'Project link',
    countLabel: (n) => `${n} projects`,
    sections: [
      {
        id: 'product',
        no: '01',
        title: 'Digital Lollipop',
        tagline: 'Exploring sensory experience and sugar-free sweetness perception',
        items: [{ name: 'Digital Lollipop · Concept v0.1', meta: 'Early concept / 3D concept', slug: 'digital-lollipop' }],
        footer: 'Concept research · Product thinking · Interaction technology',
      },
      {
        id: 'maker',
        no: '02',
        title: 'Protected Money Boxes',
        tagline: 'Turning a budget into a system',
        items: [{ name: 'Purpose-based wallet concept', meta: 'Fintech / Product concept', slug: 'money-boxes' }],
        footer: 'Financial literacy · Budgeting · Product design',
      },
      {
        id: 'graphics',
        no: '03',
        title: 'EasyATG / SECA',
        tagline: 'Exploring energy, agriculture, and useful products',
        items: [{ name: 'Solar energy & conservation concepts', meta: 'Early exploration / Website direction', slug: 'easyatg' }],
        footer: 'Sustainability · Product exploration · Digital presentation',
      },
      {
        id: 'ad',
        no: '04',
        title: 'Learning in Public',
        tagline: 'From scientific questions to explainable ideas',
        items: [{ name: 'Independent study notes', meta: 'Ongoing learning / Interdisciplinary study', slug: 'learning' }],
        footer: 'Physics · Chemistry · Biology · Artificial intelligence',
      },
    ],
  },
}

// 板块配图（横向画廊每张卡片左侧的整高封面）。放到 public/works/covers/ 下。
// 缺图时左栏用大编号渐变占位，放入图片后自动点亮。
export const SECTION_COVERS: Record<string, string> = {
  ad: `${import.meta.env.BASE_URL}works/covers/ad.jpg`,
  maker: `${import.meta.env.BASE_URL}works/covers/maker.jpg`,
  product: `${import.meta.env.BASE_URL}works/covers/product.jpg`,
  graphics: `${import.meta.env.BASE_URL}works/covers/graphics.jpg`,
}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
