import { motion } from 'framer-motion'
import { ZooopLogo } from './ZooopLogo'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'

const SOCIAL_LINKS = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/' },
]

// 履历数据（双语）。英文为译稿，可按需润色。
interface ResumeGroup {
  heading?: string
  logo?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
}
interface ResumeEntry {
  period: string
  place: string
  role?: string
  link?: { label: string; href: string }
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}
const RESUME: Record<'en' | 'zh', { title: string; entries: ResumeEntry[] }> = {
  en: {
    title: 'The Journey So Far',
    entries: [
      {
        period: 'Completed 2026',
        place: 'Collège Saint André · Kigali, Rwanda',
        role: 'Senior 6 · Physics, Chemistry & Biology (PCB)',
        points: [
          'Completed secondary education with a 97.6% final national examination result.',
          'Built a strong foundation in mathematics and the physical and life sciences.',
          'Academic focus: understanding concepts deeply, connecting disciplines, and learning through independent inquiry.'
        ],
      },
      {
        period: '2026 – Present',
        place: 'Equity Bank Rwanda',
        role: 'Bank Teller',
        points: [
          'Support customers with day-to-day banking transactions and service requests.',
          'Developing practical skills in customer communication, accuracy, service, and financial operations.',
          'Learning how trust and clear communication shape the customer experience.'
        ],
      },
      {
        period: '2026 – Present',
        place: 'Equity Leaders Program',
        role: 'Selected Scholar · College 7, Great Nyamirambo',
        points: [
          'Selected for the Equity Leaders Program and engaged in its leadership and professional development pathway.',
          'Building capability in integrity, responsibility, financial literacy, and service.',
          'Learning alongside peers and mentors while contributing through work and community-minded leadership.'
        ],
      },
      {
        period: 'Ongoing',
        place: 'Independent Innovation & Product Concepts',
        role: 'Student Innovator',
        points: [
          'Digital Lollipop: early-stage concept exploring how controlled tongue stimulation could create a perception of sweetness without adding sugar. Prototype is conceptual, not a validated medical device.',
          'Protected Money Boxes: a budgeting app concept that routes incoming funds into purpose-based wallets with spending limits and confirmation steps.',
          'EasyATG / SECA: explored solar energy and agricultural conservation concepts, including an early product and website direction.'
        ],
      },
      {
        period: '2027 · Planned academic pathway',
        place: 'Yonsei University · Seoul, South Korea',
        role: 'Scholarship-recommended candidate · intended study pathway',
        link: { label: 'Official Yonsei University website', href: 'https://www.yonsei.ac.kr/en_sc/index.do' },
        points: [
          'Recommended through a Rwanda-based higher-education scholarship pathway for a potential Spring 2027 study opportunity.',
          'Current academic interests include artificial intelligence, computing, and interdisciplinary engineering.',
          'This is a prospective academic direction, not a statement of confirmed enrolment or admission.'
        ],
      },
    ],
  },
  zh: {
    title: '成长与探索',
    entries: [
      {
        period: 'Completed 2026',
        place: 'Collège Saint André · 卢旺达基加利',
        role: '高中毕业 · 物理、化学与生物（PCB）',
        points: [
          '完成高中学业，国家毕业考试最终成绩为 97.6%。',
          '在数学、物理、化学与生命科学方面建立扎实基础。',
          '重视深入理解概念、跨学科学习与自主探索。'
        ],
      },
      {
        period: '2026 – 至今',
        place: 'Equity Bank Rwanda',
        role: '银行柜员',
        points: [
          '协助客户处理日常银行交易与服务需求。',
          '持续培养客户沟通、准确性、服务意识与金融业务能力。',
          '在实际工作中理解信任与清晰沟通对客户体验的重要性。'
        ],
      },
      {
        period: '2026 – 至今',
        place: 'Equity Leaders Program',
        role: '入选学者 · College 7, Great Nyamirambo',
        points: [
          '入选 Equity Leaders Program，参与其领导力与职业发展路径。',
          '培养诚信、责任感、金融素养与服务意识。',
          '与同伴和导师共同学习，并通过工作与社区参与实践领导力。'
        ],
      },
      {
        period: '持续进行',
        place: '独立创新与产品构想',
        role: '学生创新者',
        points: [
          'Digital Lollipop：探索通过舌部受控刺激产生甜味感知、而不额外添加糖的早期概念。该项目仍为概念原型，并非经过验证的医疗设备。',
          'Protected Money Boxes：预算应用构想，将收入分配至不同用途的钱包，并设置支出上限与确认步骤。',
          'EasyATG / SECA：探索太阳能与农业节能方向，包括早期产品和网站构想。'
        ],
      },
      {
        period: '2027 · 计划中的学术方向',
        place: 'Yonsei University · 韩国首尔',
        role: '奖学金推荐候选人 · 计划申请的学习方向',
        link: { label: '延世大学官方网站', href: 'https://www.yonsei.ac.kr/en_sc/index.do' },
        points: [
          '通过卢旺达高等教育奖学金渠道获得推荐，目标为 2027 年春季潜在学习机会。',
          '目前关注人工智能、计算机科学与跨学科工程。',
          '这是未来规划，不代表已经确认入学或获得录取。'
        ],
      },
    ],
  },
}

// 履历条目依次对应 glb 里的聚焦锚点（相机停靠点），顺序须与 entries 一致。
// 名单是唯一真源，见 data/focusPoints.ts（Scene.tsx 也从那里取）。
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading =
    group.logo === 'zooop' ? (
      <a
        className="zooop-logo-link"
        href={group.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="ZOOOP"
      >
        <ZooopLogo className="zooop-logo" animated />
      </a>
    ) : group.link ? (
      <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">
        {group.heading}
      </a>
    ) : (
      <span>{group.heading}</span>
    )

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body 包住文字内容（点保持在外做时间轴标记）：移动端可给它加卡片衬底，
          且它紧贴内容高度，不含 tl-entry 用于排布的大 padding。
          用普通 div（非 motion）：framer 变体经 React context 穿透它，叶子元素仍是
          tl-entry 的直接 stagger 子级，入场动画与包裹前完全一致。 */}
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.link && (
          <motion.div className="tl-role" variants={itemV}>
            <a className="about-link" href={entry.link.href} target="_blank" rel="noopener noreferrer">
              {entry.link.label} ↗
            </a>
          </motion.div>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' | 'zh' }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
