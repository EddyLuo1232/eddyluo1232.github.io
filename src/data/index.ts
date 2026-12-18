import type { Publication, NewsItem, SocialLink, TimelineItem, AwardItem, StudentMentee, InterestGroup } from '../types';

// Personal information
export const personalInfo = {
  name: 'Weidi(Eddy) Luo',
  title: {
    en: 'CS PhD student',
    zh: '计算机科学博士研究生'
  },
  location: {
    en: 'Athens, GA, United States',
    zh: '美国佐治亚州雅典'
  },
  email: 'luo.1455@uga.edu',
  profileImages: {
    photo: '/images/assets/profile.jpg',
    anime: '/images/assets/eddy_anime.png'
  }
};

// About section content
export const aboutContent = {
  bio: {
    en: `I just finished my first year as a CS Ph.D. student at the <a href="https://www.uga.edu/">University of Georgia</a>, advised by Prof. <a href="https://zhenxianglance.github.io/">Xiang Zhen</a>. I am also fortunate to be co-advised by <a href="https://xiaocw11.github.io/">Prof. Chaowei Xiao</a> at <a href="https://www.jhu.edu/">Johns Hopkins University</a>, a mentor I deeply respect and am sincerely grateful to. My research focuses on <strong>AI Safety and Security</strong>, including foundation models and AI agents. I am interested in how AI agents continually build and update safety knowledge through experience, memory, and reflection, using attacks and defenses as a starting point. I also explore AI and human ways of being: <strong>What shapes human consciousness? And how does it shape our understanding of the world?</strong> To me, research and art are equally meaningful ways to connect with the world and understand the value of our existence. (I also resonate with Einstein’s pursuit of order and harmony in nature, as expressed in <a href="https://www.site.uottawa.ca/~yymao/misc/Einstein_PlanckBirthday.html"><em>Principles of Research</em> (1918)</a>, his address for Max Planck’s 60th birthday.) :) I previously worked as an intern at Meta Superintelligence Labs, Virtue AI, and the International Digital Economy Academy (IDEA). I hope we can pursue meaningful research together. <span class="academic-japanese-signoff" lang="ja">どうぞよろしくお願いします!</span>`,
    zh: `我刚完成在<a href="https://www.uga.edu/">佐治亚大学</a>计算机科学博士项目的第一年学习，师从<a href="https://zhenxianglance.github.io/">Xiang Zhen 教授</a>。我也很荣幸接受<a href="https://www.jhu.edu/">约翰霍普金斯大学</a><a href="https://xiaocw11.github.io/">Chaowei Xiao 教授</a>的共同指导；他是我非常敬重并由衷感激的导师。我的研究聚焦于<strong>AI 安全与安全防护</strong>，包括基础模型与 AI 智能体。我关注 AI 智能体如何通过经验、记忆与反思，持续构建和更新安全知识，并以攻防问题为切入点。我也思考 AI 与人的存在方式：<strong>是什么塑造了人的意识？意识又如何塑造我们对世界的理解？</strong> 对我而言，科研与艺术同样是连接世界、理解自身存在价值的方式。（我也很认同爱因斯坦对自然秩序与和谐的追求，见他于 1918 年在普朗克六十岁生日庆祝会上的讲话<a href="https://www.site.uottawa.ca/~yymao/misc/Einstein_PlanckBirthday.html">《探索的动机》</a>。） :) 此前，我曾在 Meta Superintelligence Labs、Virtue AI 和 International Digital Economy Academy（IDEA）实习。期待我们有机会一起做有意义的研究。<span class="academic-japanese-signoff" lang="ja">どうぞよろしくお願いします!</span>`
  }
};

// Quote section
export const quote = {
  text: {
    en: `“From the idea that the self is not given to us, I think that there is only one practical consequence: we have to create ourselves as a work of art.”`,
    zh: `“既然自我并不是预先给定的，那么实际的结果只有一个：我们必须把自己创造为一件艺术品。”`
  },
  author: {
    en: '— Michel Foucault',
    zh: '— 米歇尔·福柯'
  },
  images: {
    left: '/images/assets/ttr.png',
    right: '/images/assets/ttg.png'
  }
};

// Student mentees
export const studentMentees: StudentMentee[] = [
  {
    id: 'qiming-zhang',
    name: 'Qiming Zhang',
    href: 'https://qimingzhang.com/',
    year: '2026',
    destination: {
      en: 'CS Ph.D., University of South Florida',
      zh: '南佛罗里达大学，计算机科学博士'
    }
  },
  {
    id: 'tianyu-lu',
    name: 'Tianyu Lu',
    href: 'https://github.com/lutianyu2001',
    year: '2026',
    destination: {
      en: 'BME M.S., Johns Hopkins University',
      zh: '约翰霍普金斯大学，生物医学工程硕士'
    }
  }
];

// Interests
export const interestIntro = {
  en: 'Beyond research, I am a violinist (Level 10, Sichuan Musicians Association), proudly advised by <a href="https://www.xiaohongshu.com/user/profile/5b82d671bced64000175907a?xsec_token=ABmARYBZrXyQ87uzzA7CCwODns1tLOerFGI4QDmBSDK9s%3D&xsec_source=pc_note">Weiyi Hu</a>. I am drawn to avant-garde art, anti-fashion design, classical music, and visual communication. I am equally interested in how cognitive science, philosophy, psychology, sociology, and language shape perception and form.',
  zh: '研究之外，我也是一名小提琴手（四川省音乐家协会十级），师从<a href="https://www.xiaohongshu.com/user/profile/5b82d671bced64000175907a?xsec_token=ABmARYBZrXyQ87uzzA7CCwODns1tLOerFGI4QDmBSDK9s%3D&xsec_source=pc_note">Weiyi Hu 老师</a>。我喜欢先锋艺术、反时尚设计、古典音乐与视觉传达。我也关注认知科学、哲学、心理学、社会学和语言如何塑造感知与形式。'
};

export const interestGroups: InterestGroup[] = [
  {
    id: 'intellectual',
    eyebrow: {
      en: 'Mind / Language / Signs',
      zh: '心灵 / 语言 / 符号'
    },
    title: {
      en: 'Intellectual Interests',
      zh: '思想兴趣'
    },
    description: {
      en: 'Questions of freedom, desire, subjectivity, perception, and how signs produce meaning.',
      zh: '关于自由、欲望、主体性、知觉，以及符号如何生产意义的问题。'
    },
    items: [
      { id: 'rationalism', title: { en: 'Rationalism', zh: '理性主义' } },
      { id: 'existentialism', title: { en: 'Existentialism', zh: '存在主义' } },
      { id: 'post-structuralism', title: { en: 'Post-structuralism', zh: '后结构主义' } },
      { id: 'deconstruction', title: { en: 'Deconstruction', zh: '解构主义' } },
      { id: 'psychoanalysis', title: { en: 'Psychoanalysis', zh: '精神分析' } },
      { id: 'phenomenology', title: { en: 'Phenomenology', zh: '现象学' } },
      { id: 'semiotics', title: { en: 'Semiotics', zh: '符号学' } },
      { id: 'frankfurt-school', title: { en: 'Frankfurt School', zh: '法兰克福学派' } }
    ]
  },
  {
    id: 'aesthetic',
    eyebrow: {
      en: 'Form / Memory / Ideology',
      zh: '形式 / 记忆 / 意识形态'
    },
    title: {
      en: 'Visual Language',
      zh: '视觉语言'
    },
    description: {
      en: 'The tension between discipline and rupture, order and decay, memory and ideology.',
      zh: '纪律与断裂、秩序与废墟、记忆与意识形态之间的张力。'
    },
    items: [
      { id: 'avant-garde', title: { en: 'Avant-garde', zh: '先锋' } },
      { id: 'minimalism', title: { en: 'Minimalism', zh: '极简主义' } },
      { id: 'post-soviet', title: { en: 'Post-Soviet', zh: '后苏维埃' } },
      { id: 'dark-gothic', title: { en: 'Dark Gothic', zh: '暗黑哥特' } }
    ]
  },
  {
    id: 'philosophers',
    eyebrow: {
      en: 'Reason / Being / Critique',
      zh: '理性 / 存在 / 批判'
    },
    title: {
      en: 'Favorite Philosophers',
      zh: '喜欢的哲学家'
    },
    items: [
      { id: 'immanuel-kant', title: { en: 'Immanuel Kant', zh: '伊曼努尔·康德' } },
      { id: 'friedrich-nietzsche', title: { en: 'Friedrich Nietzsche', zh: '弗里德里希·尼采' } },
      { id: 'martin-heidegger', title: { en: 'Martin Heidegger', zh: '马丁·海德格尔' } },
      { id: 'ludwig-wittgenstein', title: { en: 'Ludwig Wittgenstein', zh: '路德维希·维特根斯坦' } },
      { id: 'jean-paul-sartre', title: { en: 'Jean-Paul Sartre', zh: '让-保罗·萨特' } },
      { id: 'albert-camus', title: { en: 'Albert Camus', zh: '阿尔贝·加缪' } },
      { id: 'michel-foucault', title: { en: 'Michel Foucault', zh: '米歇尔·福柯' } },
      { id: 'jacques-derrida', title: { en: 'Jacques Derrida', zh: '雅克·德里达' } },
      { id: 'pierre-bourdieu', title: { en: 'Pierre Bourdieu', zh: '皮埃尔·布迪厄' } }
    ]
  },
  {
    id: 'books',
    eyebrow: {
      en: 'Reason / Mind / History',
      zh: '理性 / 心智 / 历史'
    },
    title: {
      en: 'Favorite Books',
      zh: '喜欢的书'
    },
    items: [
      {
        id: 'critique-of-pure-reason',
        title: { en: 'Critique of Pure Reason', zh: '《纯粹理性批判》' },
        detail: { en: 'Immanuel Kant', zh: '伊曼努尔·康德' }
      },
      {
        id: 'time-and-being',
        title: { en: 'Time and Being', zh: '《时间与存在》' },
        detail: { en: 'Martin Heidegger', zh: '马丁·海德格尔' }
      },
      {
        id: 'the-second-sex',
        title: { en: 'The Second Sex', zh: '《第二性》' },
        detail: { en: 'Simone de Beauvoir', zh: '西蒙娜·德·波伏娃' }
      },
      {
        id: 'sapiens',
        title: { en: 'Sapiens: A Brief History of Humankind', zh: '《人类简史》' },
        detail: { en: 'Yuval Noah Harari', zh: '尤瓦尔·诺亚·赫拉利' }
      },
      {
        id: 'antifragile',
        title: { en: 'Antifragile: Things That Gain from Disorder', zh: '《反脆弱》' },
        detail: { en: 'Nassim Nicholas Taleb', zh: '纳西姆·尼古拉斯·塔勒布' }
      },
      {
        id: 'how-the-mind-works',
        title: { en: 'How the Mind Works', zh: '《心智探奇》' },
        detail: { en: 'Steven Pinker', zh: '史蒂芬·平克' }
      }
    ]
  },
  {
    id: 'fashion-designers',
    eyebrow: {
      en: 'Silhouette / Cut / Form',
      zh: '廓形 / 剪裁 / 形式'
    },
    title: {
      en: 'Fashion References',
      zh: '时尚参照'
    },
    items: [
      { id: 'demna-gvasalia', title: { en: 'Demna Gvasalia', zh: '登姆纳·格瓦萨利亚' } },
      { id: 'martin-margiela', title: { en: 'Martin Margiela', zh: '马丁·马吉拉' } },
      { id: 'helmut-lang', title: { en: 'Helmut Lang', zh: '赫尔穆特·朗' } },
      { id: 'ann-demeulemeester', title: { en: 'Ann Demeulemeester', zh: '安·德穆勒梅斯特' } },
      { id: 'yohji-yamamoto', title: { en: 'Yohji Yamamoto', zh: '山本耀司' } },
      { id: 'cristobal-balenciaga', title: { en: 'Cristóbal Balenciaga', zh: '克里斯托瓦尔·巴黎世家' } }
    ]
  },
  {
    id: 'works',
    eyebrow: {
      en: 'Pieces I Return To',
      zh: '经常回到的曲目'
    },
    title: {
      en: 'Favorite Music',
      zh: '喜欢的音乐'
    },
    items: [
      {
        id: 'monti-csardas',
        creator: { en: 'Vittorio Monti', zh: '维托里奥·蒙蒂' },
        title: { en: 'Csárdás', zh: '《查尔达什》' },
        detail: { en: 'Repertoire', zh: '会演奏' },
        detailTone: 'repertoire'
      },
      {
        id: 'mozart-k219',
        creator: { en: 'Wolfgang Amadeus Mozart', zh: '沃尔夫冈·阿马德乌斯·莫扎特' },
        title: { en: 'Violin Concerto No. 5 in A major, K. 219', zh: '《A 大调第五小提琴协奏曲，K. 219》' },
        detail: { en: 'Learning · Movement I', zh: '学习中 · 第一乐章' },
        detailTone: 'learning'
      },
      {
        id: 'mozart-k218',
        creator: { en: 'Wolfgang Amadeus Mozart', zh: '沃尔夫冈·阿马德乌斯·莫扎特' },
        title: { en: 'Violin Concerto No. 4 in D major, K. 218', zh: '《D 大调第四小提琴协奏曲，K. 218》' }
      },
      {
        id: 'mozart-k216',
        creator: { en: 'Wolfgang Amadeus Mozart', zh: '沃尔夫冈·阿马德乌斯·莫扎特' },
        title: { en: 'Violin Concerto No. 3 in G major, K. 216', zh: '《G 大调第三小提琴协奏曲，K. 216》' }
      },
      {
        id: 'vivaldi-rv356',
        creator: { en: 'Antonio Vivaldi', zh: '安东尼奥·维瓦尔第' },
        title: { en: 'Violin Concerto in A minor, Op. 3 No. 6, RV 356', zh: '《a 小调小提琴协奏曲，Op. 3 No. 6, RV 356》' },
        detail: { en: 'Repertoire · Movement I', zh: '会演奏 · 第一乐章' },
        detailTone: 'repertoire'
      },
      {
        id: 'vivaldi-rv279',
        creator: { en: 'Antonio Vivaldi', zh: '安东尼奥·维瓦尔第' },
        title: {
          en: 'Violin Concerto in E minor, Op. 4 No. 2, RV 279',
          zh: '《e 小调小提琴协奏曲，Op. 4 No. 2, RV 279》'
        }
      },
      {
        id: 'vivaldi-four-seasons',
        creator: { en: 'Antonio Vivaldi', zh: '安东尼奥·维瓦尔第' },
        title: { en: 'The Four Seasons, Op. 8, Nos. 1-4', zh: '《四季，Op. 8, Nos. 1-4》' },
        detail: { en: 'Repertoire · Spring', zh: '会演奏 ·《春》' },
        detailTone: 'repertoire'
      },
      {
        id: 'handel-hwv371',
        creator: { en: 'George Frideric Handel', zh: '乔治·弗里德里克·亨德尔' },
        title: { en: 'Violin Sonata in D major, HWV 371', zh: '《D 大调小提琴奏鸣曲，HWV 371》' },
        detail: { en: 'Repertoire · Movements I–II', zh: '会演奏 · 第一、二乐章' },
        detailTone: 'repertoire'
      },
      {
        id: 'bach-solo',
        creator: { en: 'Johann Sebastian Bach', zh: '约翰·塞巴斯蒂安·巴赫' },
        title: { en: 'Sonatas and Partitas for Solo Violin, BWV 1001-1006', zh: '《无伴奏小提琴奏鸣曲与组曲，BWV 1001-1006》' }
      },
      {
        id: 'bach-bwv1041',
        creator: { en: 'Johann Sebastian Bach', zh: '约翰·塞巴斯蒂安·巴赫' },
        title: { en: 'Violin Concerto in A minor, BWV 1041', zh: '《a 小调小提琴协奏曲，BWV 1041》' }
      },
      {
        id: 'paganini-caprice-24',
        creator: { en: 'Niccolò Paganini', zh: '尼科罗·帕格尼尼' },
        title: { en: '24 Caprices for Solo Violin, Op. 1: No. 24 in A minor', zh: '《24 首无伴奏小提琴随想曲，Op. 1：第 24 首 a 小调》' }
      }
    ]
  },
  {
    id: 'photos',
    eyebrow: {
      en: 'A Study',
      zh: '一则片段'
    },
    title: {
      en: 'Photos',
      zh: '照片'
    },
    items: [],
    visuals: [
      {
        src: '/images/interests/violin-performance.jpg',
        alt: { en: 'Eddy playing the violin', zh: 'Eddy 演奏小提琴' },
        variant: 'landscape'
      }
    ]
  }
];

// Social links
export const socialLinks: SocialLink[] = [
  {
    id: 'github',
    href: 'https://github.com/EddyLuo1232',
    icon: 'fab fa-github',
    label: { en: 'GitHub', zh: 'GitHub' }
  },
  {
    id: 'twitter',
    href: 'https://x.com/luoweidi84',
    icon: 'fab fa-twitter',
    label: { en: 'Twitter', zh: 'Twitter' }
  },
  {
    id: 'instagram',
    href: 'https://www.instagram.com/edddddy_is_rising_star/',
    icon: 'fab fa-instagram',
    label: { en: 'Instagram', zh: 'Instagram' }
  },
  {
    id: 'linkedin',
    href: 'https://www.linkedin.com/in/weidi-luo-aa02b5242',
    icon: 'fab fa-linkedin',
    label: { en: 'LinkedIn', zh: 'LinkedIn' }
  },
  {
    id: 'scholar',
    href: 'https://scholar.google.com/citations?user=EZzmjVUAAAAJ&hl=zh-CN',
    icon: 'fas fa-graduation-cap',
    label: { en: 'Google Scholar', zh: 'Google Scholar' }
  },
  {
    id: 'cv',
    href: '/docs/pdfs/CV_Eddy.pdf',
    icon: 'fas fa-file-lines',
    label: { en: 'Resume', zh: '简历' }
  }
];

// Education and experience
export const educationItems: TimelineItem[] = [
  {
    id: 'uga-phd',
    initials: 'UGA',
    logo: '/images/assets/uga-top-shield.png',
    name: {
      en: 'University of Georgia',
      zh: '佐治亚大学'
    },
    dept: {
      en: 'School of Computing',
      zh: '计算学院'
    },
    position: {
      en: 'Ph.D. Student in Computer Science',
      zh: '计算机科学博士研究生'
    },
    date: {
      en: 'Aug 2025 - Present',
      zh: '2025.08 - 至今'
    }
  },
  {
    id: 'osu-ba',
    initials: 'OSU',
    logo: '/images/assets/osu-buckeyes-logo.png',
    name: {
      en: 'The Ohio State University',
      zh: '俄亥俄州立大学'
    },
    dept: {
      en: 'College of Arts and Sciences',
      zh: '文理学院'
    },
    position: {
      en: 'B.A. in Computer and Information Science',
      zh: '计算机与信息科学学士（B.A.）'
    },
    date: {
      en: 'Aug 2022 - May 2025',
      zh: '2022.08 - 2025.05'
    }
  }
];

export const experienceItems: TimelineItem[] = [
  {
    id: 'meta-superintelligence-labs',
    initials: 'MSL',
    logo: '/images/assets/meta.jpg',
    name: {
      en: 'Meta Superintelligence Labs',
      zh: 'Meta Superintelligence Labs'
    },
    dept: {
      en: 'Menlo Park, CA, USA',
      zh: '美国加州门洛帕克'
    },
    position: {
      en: 'Internship, Research Scientist',
      zh: '研究科学家实习生'
    },
    date: {
      en: 'Jun 2026 - Aug 2026',
      zh: '2026.06 - 2026.08'
    }
  },
  {
    id: 'virtue-ai',
    initials: 'VAI',
    logo: '/images/assets/virtue-ai-logo.jpg',
    name: {
      en: 'Virtue AI',
      zh: 'Virtue AI'
    },
    dept: {
      en: 'San Francisco, CA, USA',
      zh: '美国加州旧金山'
    },
    position: {
      en: 'Internship, Research Scientist',
      zh: '研究科学家实习生'
    },
    date: {
      en: 'May 2026 - Jun 2026',
      zh: '2026.05 - 2026.06'
    }
  },
  {
    id: 'idea',
    initials: 'IDEA',
    logo: '/images/assets/idea-logo.png',
    name: {
      en: 'IDEA',
      zh: 'IDEA'
    },
    dept: {
      en: 'Shenzhen, Guangdong, China',
      zh: '中国广东深圳'
    },
    position: {
      en: 'Internship, Machine Learning Engineer',
      zh: '机器学习工程师实习生'
    },
    date: {
      en: 'Jul 2024 - Oct 2024',
      zh: '2024.07 - 2024.10'
    }
  }
];

export const awardItems: AwardItem[] = [
  {
    id: 'neurips-2026-top-reviewer',
    name: {
      en: 'Top Reviewer',
      zh: 'Top Reviewer（优秀审稿人）'
    },
    institution: {
      en: 'NeurIPS',
      zh: 'NeurIPS'
    },
    date: {
      en: '2026',
      zh: '2026'
    }
  },
  {
    id: 'uga-research-award',
    name: {
      en: 'Graduate Student Research Award',
      zh: 'Graduate Student Research Award'
    },
    institution: {
      en: 'School of Computing, University of Georgia',
      zh: '佐治亚大学计算学院'
    },
    date: {
      en: '2026',
      zh: '2026'
    }
  },
  {
    id: 'safebench-prize',
    name: {
      en: '$20,000 SafeBench Prize',
      zh: '$20,000 SafeBench 奖'
    },
    institution: {
      en: 'Center for AI Safety',
      zh: 'Center for AI Safety'
    },
    date: {
      en: '2025',
      zh: '2025'
    }
  },
  {
    id: 'osu-deans-list',
    name: {
      en: 'Dean’s List',
      zh: '院长嘉许名单'
    },
    institution: {
      en: 'College of Arts and Sciences, The Ohio State University',
      zh: '俄亥俄州立大学文理学院'
    },
    date: {
      en: '2023, 2025',
      zh: '2023、2025'
    }
  },
  {
    id: 'osu-cum-laude',
    name: {
      en: 'Cum Laude',
      zh: '荣誉毕业（Cum Laude）'
    },
    institution: {
      en: 'The Ohio State University',
      zh: '俄亥俄州立大学'
    },
    date: {
      en: '2025',
      zh: '2025'
    }
  },
  {
    id: 'imperial-summer-school-scholarship',
    name: {
      en: '£800 Summer School Scholarship',
      zh: '暑校 £800 奖学金'
    },
    institution: {
      en: 'Imperial College London',
      zh: '帝国理工学院'
    },
    date: {
      en: '2021',
      zh: '2021'
    }
  }
];

// Good news items
export const goodNewsItems: NewsItem[] = [
  {
    id: 'autoredclaw-iclr-2027',
    date: '2026.12',
    tag: { en: 'Paper', zh: '论文' },
    content: {
      en: `Our paper <em>AutoRedClaw: Automated Red-Teaming for Claw-Style Agents</em> has been accepted at <strong>ICLR 2027</strong>. Thanks to my collaborators.`,
      zh: `我们的论文 <em>AutoRedClaw：面向 Claw 类智能体的自动化红队测试</em> 已被 <strong>ICLR 2027</strong> 接收。感谢所有合作者。`
    }
  },
  {
    id: 'neurips-2026-top-reviewer',
    date: '2026.10',
    tag: { en: 'Honor', zh: '荣誉' },
    content: {
      en: `I have been recognized as a <strong>Top Reviewer</strong> at <strong>NeurIPS 2026</strong>.`,
      zh: `我被 <strong>NeurIPS 2026</strong> 评为 <strong>Top Reviewer（优秀审稿人）</strong>。`
    }
  },
  {
    id: 'agentlens-neurips-2026',
    date: '2026.09.24',
    tag: { en: 'Paper', zh: '论文' },
    content: {
      en: `Our work <em>Agent MechSuits: Mechanistic Subspace Safety Steering for Multi-Turn CLI Agents</em> has been accepted by <strong>NeurIPS'2026</strong>. Thanks to my collaborators.`,
      zh: `我们的论文 <em>Agent MechSuits: Mechanistic Subspace Safety Steering for Multi-Turn CLI Agents</em> 被 <strong>NeurIPS 2026</strong> 接收。感谢所有合作者。`
    }
  },
  {
    id: 'emnlp-2026-findings',
    date: '2026.08.21',
    tag: { en: 'Paper', zh: '论文' },
    content: {
      en: `Our work <em>Your Harness is Not Secure: Benchmarking Real-world threat of Command Line Interface Agent</em> has been accepted by <strong>EMNLP'2026 Findings</strong>. Thanks to my collaborators.`,
      zh: `我们的论文 <em>你的智能体执行框架并不安全：命令行界面智能体真实世界威胁基准评测</em> 被 <strong>EMNLP 2026 Findings</strong> 接收。感谢所有合作者。`
    }
  },
  {
    id: 'meta-superintelligence-labs',
    date: '2026.07.20',
    tag: { en: 'Position', zh: '职位' },
    content: {
      en: `I will join <strong>Meta Superintelligence Labs</strong> as a Research Scientist Intern in Menlo Park, CA, USA, where I will work on AI agent red-teaming.`,
      zh: `我将以研究科学家实习生的身份加入位于美国加州门洛帕克的 <strong>Meta Superintelligence Labs</strong>，开展 AI 智能体红队测试相关研究。`
    }
  },
  {
    id: 'microsoft-pyrit',
    date: '2026.06.07',
    tag: { en: 'Industry', zh: '行业' },
    content: {
      en: `Our work <em>JailBreakV-28K: A Benchmark for Assessing the Robustness of MultiModal Large Language Models against Jailbreak Attacks</em> has been integrated into <strong><a href="https://github.com/microsoft/PyRIT" target="_blank" rel="noopener noreferrer">Microsoft's PyRIT</a></strong>, an open-source framework that helps security professionals and engineers proactively identify risks in generative AI systems.`,
      zh: `我们的工作 <em>JailBreakV-28K：面向多模态大语言模型越狱攻击鲁棒性评估的基准</em> 已被集成进 <strong><a href="https://github.com/microsoft/PyRIT" target="_blank" rel="noopener noreferrer">Microsoft PyRIT</a></strong>。PyRIT 是一个开源框架，可帮助安全从业者和工程师主动识别生成式 AI 系统中的风险。`
    }
  },
  {
    id: 'aiwild-2026-oral',
    date: '2026.05.23',
    tag: { en: 'Workshop', zh: '研讨会' },
    content: {
      en: `Our work <em>Your Harness is Not Secure: Benchmarking Real-world threat of Command Line Interface Agent</em> has been accepted by the Second Workshop on Agents in the Wild: Safety, Security, and Beyond (ICML 2026 AIWILD) as an <strong>Oral Presentation (Top 1.22%)</strong>.`,
      zh: `我们的工作 <em>你的智能体执行框架并不安全：命令行界面智能体真实世界威胁基准评测</em> 被 第二届 Agents in the Wild：Safety, Security, and Beyond 研讨会（ICML 2026 AIWILD） 接收为<strong>口头报告（Top 1.22%）</strong>。`
    }
  },
  {
    id: 'virtue-ai-intern',
    date: '2026.05.07',
    tag: { en: 'Position', zh: '职位' },
    content: {
      en: `I will join <strong><a href="https://www.virtueai.com/" target="_blank">Virtue AI</a></strong> as a Research Scientist Intern in San Francisco, CA, USA.`,
      zh: `我将以研究科学家实习生的身份加入位于美国加州旧金山的 <strong><a href="https://www.virtueai.com/" target="_blank">Virtue AI</a></strong>。`
    }
  },
  {
    id: 'uga-graduate-student-research-award',
    date: '2026.04.10',
    tag: { en: 'Award', zh: '获奖' },
    content: {
      en: `I received the <strong>Graduate Student Research Award</strong> from the School of Computing at the University of Georgia.`,
      zh: `我获得了佐治亚大学计算学院颁发的 <strong>Graduate Student Research Award</strong>。`
    }
  },
  {
    id: 'iclr-2026',
    date: '2026.01.26',
    tag: { en: 'Paper', zh: '论文' },
    content: {
      en: `Our work <em>Doxing via the Lens: Revealing Location-related Privacy Leakage on Multi-modal Large Reasoning Models</em> has been accepted by <strong>ICLR'2026</strong>. Thanks to my collaborators.`,
      zh: `我们的工作 <em>镜头中的开盒风险：揭示多模态大型推理模型中的位置相关隐私泄露</em> 被 <strong>ICLR 2026</strong> 接收。感谢所有合作者。`
    }
  },
  {
    id: 'iccv-trustworthy-fms-2025-oral',
    date: '2025.08.16',
    tag: { en: 'Workshop', zh: '研讨会' },
    content: {
      en: `Our work <em>Doxing via the Lens: Revealing Location-related Privacy Leakage on Multi-modal Large Reasoning Models</em> has been accepted by the ICCV Trustworthy FMs Workshop as an <strong>Oral Presentation</strong>.`,
      zh: `我们的工作 <em>镜头中的开盒风险：揭示多模态大型推理模型中的位置相关隐私泄露</em> 被 ICCV Trustworthy FMs Workshop 接收为<strong>口头报告</strong>。`
    }
  },
  {
    id: 'nvidia-garak',
    date: '2025.07.15',
    tag: { en: 'Industry', zh: '行业' },
    content: {
      en: `Our work <em>JailBreakV-28K: A Benchmark for Assessing the Robustness of MultiModal Large Language Models against Jailbreak Attacks</em> has been integrated into <strong><a href="https://github.com/NVIDIA/garak" target="_blank" rel="noopener noreferrer">NVIDIA's garak</a></strong>, an LLM vulnerability scanner, enhancing multimodal AI security assessment capabilities.`,
      zh: `我们的工作 <em>JailBreakV-28K：面向多模态大语言模型越狱攻击鲁棒性评估的基准</em> 已被集成进 <strong><a href="https://github.com/NVIDIA/garak" target="_blank" rel="noopener noreferrer">NVIDIA garak</a></strong>。garak 是一个 LLM 漏洞扫描器，可进一步增强多模态 AI 安全评估能力。`
    }
  },
  {
    id: 'acl-2025',
    date: '2025.05.15',
    tag: { en: 'Paper', zh: '论文' },
    content: {
      en: `Two of our works, <em>AGrail: A Lifelong Agent Guardrail with Effective and Adaptive Safety Detection</em> and <em>Disentangling Memory and Reasoning Ability in Large Language Models</em> have been accepted by <strong>ACL'2025</strong> main conference. Thanks to my collaborators.`,
      zh: `我们的两项工作 <em>AGrail：面向终身智能体的护栏与有效自适应安全检测</em> 和 <em>解耦大语言模型中的记忆与推理能力</em> 被 <strong>ACL 2025</strong> 主会接收。感谢所有合作者。`
    }
  },
  {
    id: 'osu-graduation-2025',
    date: '2025.05',
    tag: { en: 'Education', zh: '毕业' },
    content: {
      en: `I graduated from <strong>The Ohio State University</strong> with a B.A. in Computer and Information Science, earning <strong>Cum Laude</strong> honors. I was also named to the College of Arts and Sciences <strong>Dean’s List</strong> again.`,
      zh: `我从<strong>俄亥俄州立大学</strong>毕业，获得计算机与信息科学学士学位（B.A.），并获授 <strong>Cum Laude</strong> 毕业荣誉。同月，我再次入选文理学院的<strong>院长嘉许名单（Dean’s List）</strong>。`
    }
  },
  {
    id: 'safebench-award',
    date: '2025.04.15',
    tag: { en: 'Award', zh: '获奖' },
    content: {
      en: `Our work <em>JailBreakV-28K: A Benchmark for Assessing the Robustness of MultiModal Large Language Models against Jailbreak Attacks</em> wins <strong>$20,000</strong> SafeBench Prize for Advancing MultiModal Large Language Model Security Benchmarking from Center for AI Safety.`,
      zh: `我们的工作 <em>JailBreakV-28K：面向多模态大语言模型越狱攻击鲁棒性评估的基准</em> 获得 Center for AI Safety 颁发的 <strong>20,000 美元</strong> SafeBench 奖，以表彰其对多模态大语言模型安全基准评测的贡献。`
    }
  },
  {
    id: 'uga-phd',
    date: '2025.04.09',
    tag: { en: 'Position', zh: '职位' },
    content: {
      en: `I will join the University of Georgia as a <strong>PhD student</strong> in August 2025.`,
      zh: `我将于 2025 年 8 月加入佐治亚大学，攻读<strong>博士学位</strong>。`
    }
  },
  {
    id: 'naacl-2025-findings',
    date: '2025.01',
    tag: { en: 'Paper', zh: '论文' },
    content: {
      en: `Our work <em><a href="https://aclanthology.org/2025.findings-naacl.368/" target="_blank" rel="noopener noreferrer">Dynamic Guided and Domain Applicable Safeguards for Enhanced Security in Large Language Models</a></em> was accepted by <strong>NAACL 2025 Findings</strong>. Thanks to my collaborators.`,
      zh: `我们的工作 <em><a href="https://aclanthology.org/2025.findings-naacl.368/" target="_blank" rel="noopener noreferrer">Dynamic Guided and Domain Applicable Safeguards for Enhanced Security in Large Language Models</a></em> 被 <strong>NAACL 2025 Findings</strong> 接收。感谢所有合作者。`
    }
  },
  {
    id: 'idea-ml-engineer',
    date: '2024.07',
    tag: { en: 'Position', zh: '职位' },
    content: {
      en: `I joined the <strong>International Digital Economy Academy (IDEA)</strong> in Shenzhen, Guangdong, as a Machine Learning Engineer.`,
      zh: `我以机器学习工程师的身份加入位于广东深圳的 <strong>International Digital Economy Academy（IDEA）</strong>。`
    }
  },
  {
    id: 'cikm-2024-context',
    date: '2024.07',
    tag: { en: 'Paper', zh: '论文' },
    content: {
      en: `Our work <em>Reviving the Context: Camera Trap Species Classification as Link Prediction on Multimodal Knowledge Graphs</em> was accepted by <strong>CIKM 2024</strong>. Thanks to my collaborators.`,
      zh: `我们的工作 <em>Reviving the Context: Camera Trap Species Classification as Link Prediction on Multimodal Knowledge Graphs</em> 被 <strong>CIKM 2024</strong> 接收。感谢所有合作者。`
    }
  },
  {
    id: 'colm-2024-jailbreakv',
    date: '2024.07',
    tag: { en: 'Paper', zh: '论文' },
    content: {
      en: `Our work <em>JailBreakV-28K: A Benchmark for Assessing the Robustness of MultiModal Large Language Models against Jailbreak Attacks</em> was accepted by the inaugural <strong>COLM 2024</strong>. Thanks to my collaborators.`,
      zh: `我们的工作 <em>JailBreakV-28K: A Benchmark for Assessing the Robustness of MultiModal Large Language Models against Jailbreak Attacks</em> 被首届 <strong>COLM 2024</strong> 接收。感谢所有合作者。`
    }
  },
  {
    id: 'cv4animals-2024-oral',
    date: '2024.05',
    tag: { en: 'Workshop', zh: '研讨会' },
    content: {
      en: `My first work, <em>Bringing Back the Context: Camera Trap Species Identification as Link Prediction on Multimodal Knowledge Graphs</em>, was accepted by the CVPR 2024 CV4Animals Workshop as an <strong>Oral Presentation</strong>. Thanks to my collaborators.`,
      zh: `我的第一项工作 <em>Bringing Back the Context: Camera Trap Species Identification as Link Prediction on Multimodal Knowledge Graphs</em> 被 CVPR 2024 CV4Animals Workshop 接收为<strong>口头报告</strong>。感谢所有合作者。`
    }
  },
  {
    id: 'safo-lab',
    date: '2023.12',
    tag: { en: 'Position', zh: '职位' },
    content: {
      en: `I joined <strong>SaFo Lab</strong> as a Research Student Intern at the University of Wisconsin–Madison, advised by Prof. Chaowei Xiao.`,
      zh: `我以研究实习生身份加入威斯康星大学麦迪逊分校的 <strong>SaFo Lab</strong>，师从 Chaowei Xiao 教授。`
    }
  },
  {
    id: 'osu-deans-list-2023',
    date: '2023.01',
    tag: { en: 'Award', zh: '荣誉' },
    content: {
      en: `I was named to the College of Arts and Sciences <strong>Dean’s List</strong> at <strong>The Ohio State University</strong>.`,
      zh: `我入选了<strong>俄亥俄州立大学文理学院</strong>的<strong>院长嘉许名单（Dean’s List）</strong>。`
    }
  },
  {
    id: 'osu-nlp-icicle',
    date: '2022.08',
    tag: { en: 'Position', zh: '职位' },
    content: {
      en: `I joined the <strong>OSU NLP Group</strong> and <strong>ICICLE</strong> under the guidance of Prof. Yu Su. This was my first experience with formal academic research.`,
      zh: `我加入了 <strong>OSU NLP Group</strong> 和 <strong>ICICLE</strong>，接受 Yu Su 教授的指导。这是我第一次接触正式的学术研究。`
    }
  },
  {
    id: 'osu-undergraduate',
    date: '2022.08',
    tag: { en: 'Position', zh: '职位' },
    content: {
      en: `I will join the College of Arts and Sciences at <strong>The Ohio State University</strong> as an undergraduate student in Computer and Information Science in August 2022.`,
      zh: `我将于 2022 年 8 月加入<strong>俄亥俄州立大学文理学院</strong>，攻读计算机与信息科学本科学位。`
    }
  },
  {
    id: 'xjtlu-data-science-competition',
    date: '2022',
    tag: { en: 'Award', zh: '获奖' },
    content: {
      en: 'I won <strong>First Prize</strong> in the Data Science Competition at Xi’an Jiaotong-Liverpool University.',
      zh: '我获得了西交利物浦大学数据科学比赛<strong>一等奖</strong>。'
    }
  },
  {
    id: 'imperial-data-science-summer-school',
    date: '2021.06',
    tag: { en: 'Award', zh: '奖学金' },
    content: {
      en: `I was admitted to the <strong>Imperial Data Science Online Summer School</strong> at Imperial College London with an <strong>£800 scholarship</strong>, though I ultimately declined the offer.`,
      zh: `我被帝国理工学院的 <strong>Imperial Data Science Online Summer School</strong> 录取，并获得了 <strong>800 英镑奖学金</strong>，但最终选择放弃这一机会。`
    }
  },
  {
    id: 'uc-berkeley-summer-school',
    date: '2021.06',
    tag: { en: 'Position', zh: '职位' },
    content: {
      en: `I attended the <strong>UC Berkeley Summer School</strong>, where I learned Python.`,
      zh: `我参加了 <strong>UC Berkeley Summer School</strong>，并在那里学会了 Python。`
    }
  },
  {
    id: 'nc-state-geats',
    date: '2021',
    tag: { en: 'Position', zh: '职位' },
    content: {
      en: `I was admitted to the <strong>NC State GEATS Summer Research Program</strong> and began my first research experience. Although the program was intended for second-year students, I was delighted to receive an exception as a first-year student.`,
      zh: `我被 <strong>NC State GEATS Summer Research Program</strong> 录取，开启了人生中的第一段科研经历。虽然项目原本面向大二学生，我很开心能在大一时被破格录取。`
    }
  }
];

// Setbacks are kept separate so visitors can choose which side of the journey to read.
export const badNewsItems: NewsItem[] = [
  {
    id: 'harness-submission-journey',
    date: '2026.05',
    tag: { en: 'Paper', zh: '论文' },
    content: {
      en: `During 2026, our work <em>Your Harness is Not Secure: Benchmarking Real-world threat of Command Line Interface Agent</em> was rejected by <strong>ICLR 2026</strong>, desk-rejected by <strong>ICML 2026</strong>, and later withdrawn from <strong>COLM 2026</strong> while we continued refining the work.`,
      zh: `2026 年，我们的工作 <em>Your Harness is Not Secure: Benchmarking Real-world threat of Command Line Interface Agent</em> 先后被 <strong>ICLR 2026</strong> 拒绝、被 <strong>ICML 2026</strong> desk reject，之后又从 <strong>COLM 2026</strong> 撤稿。在这个过程中，我们继续完善这项工作。`
    }
  },
  {
    id: 'ieee-sp-2026-rejection',
    date: '2025.10',
    tag: { en: 'Paper', zh: '论文' },
    content: {
      en: `The first submission of <em>Doxing via the Lens: Revealing Location-related Privacy Leakage on Multi-modal Large Reasoning Models</em> was rejected by <strong>IEEE S&amp;P</strong>, and we continued developing the work.`,
      zh: `<em>Doxing via the Lens: Revealing Location-related Privacy Leakage on Multi-modal Large Reasoning Models</em> 的第一次投稿被 <strong>IEEE S&amp;P</strong> 拒绝，我们选择继续完善这项工作。`
    }
  },
  {
    id: 'phd-applications-2025',
    date: '2025.03',
    tag: { en: 'Position', zh: '职位' },
    content: {
      en: `My initial round of PhD applications ended without an offer.`,
      zh: `我的第一轮 PhD 申请最终没有收到 offer。`
    }
  },
  {
    id: 'context-submission-journey',
    date: '2024.03',
    tag: { en: 'Paper', zh: '论文' },
    content: {
      en: `From 2023 to 2024, my first conference paper, <em>Bringing Back the Context: Camera Trap Species Identification as Link Prediction on Multimodal Knowledge Graphs</em>, received low scores at <strong>NeurIPS 2023</strong> and was withdrawn, then was rejected by <strong>AAAI 2024</strong> and <strong>Methods in Ecology and Evolution</strong>. These cycles prompted us to keep revising the work and how we communicated it.`,
      zh: `从 2023 年到 2024 年，我的第一篇 conference 论文 <em>Bringing Back the Context: Camera Trap Species Identification as Link Prediction on Multimodal Knowledge Graphs</em> 在 <strong>NeurIPS 2023</strong> 得到较低评分后撤稿，随后又被 <strong>AAAI 2024</strong> 和 <strong>Methods in Ecology and Evolution</strong> 拒绝。这些经历促使我们不断修改工作，也重新思考如何更好地表达它。`
    }
  },
  {
    id: 'us-transfer-rejections-2022',
    date: '2022.06',
    tag: { en: 'Position', zh: '职位' },
    content: {
      en: `My initial transfer applications did not work out as expected. <strong>The Ohio State University</strong> was the only school that offered me admission, and I chose to continue my undergraduate journey there.`,
      zh: `最初的转学申请没有像预期那样展开，只有<strong>俄亥俄州立大学</strong>录取了我，于是我选择在那里继续自己的本科旅程。`
    }
  },
  {
    id: 'undergraduate-admission-2020',
    date: '2020.08',
    tag: { en: 'Position', zh: '职位' },
    content: {
      en: `My original university plan did not work out, and I began my undergraduate studies at <strong>Xi'an Jiaotong-Liverpool University</strong>.`,
      zh: `最初的大学计划没有实现，我在<strong>西交利物浦大学</strong>开始了自己的本科学习。`
    }
  }
];

// Publications
export const publications: Publication[] = [
  {
    id: 'agentlens',
    badge: 'NeurIPS',
    badgeLogo: '/images/conference/NeurIPS.svg',
    badgeLogoAlt: 'NeurIPS',
    image: '/images/publications/agentlens.png',
    alt: 'Agent MechSuits',
    authors: '<span class="highlight"><strong>Weidi Luo</strong></span>, Qiming Zhang, Yihao Quan, Mingyu Jin, Jie Cai, Chaowei Xiao, Jingcheng Niu, Zhen Xiang',
    title: {
      en: '<em>Agent MechSuits: Mechanistic Subspace Safety Steering for Multi-Turn CLI Agents</em>',
      zh: '<em>Agent MechSuits: Mechanistic Subspace Safety Steering for Multi-Turn CLI Agents</em>'
    },
    links: [
      { href: 'https://arxiv.org/pdf/2606.22673', label: { en: '[Paper]', zh: '[论文]' } },
      { href: 'https://eddyluo.com/Agent-MechSuits/', label: { en: '[Project Page]', zh: '[项目主页]' } },
      { href: 'https://github.com/EddyLuo1232/AgentMechSuits', label: { en: '[Code]', zh: '[代码]' } },
      { href: 'https://huggingface.co/datasets/EddyLuo/MAS', icon: 'huggingface', label: { en: '[Hugging Face Dataset]', zh: '[Hugging Face 数据集]' } }
    ]
  },
  {
    id: 'advcua',
    badge: 'EMNLP\'2026',
    presentation: {
      venue: 'ICML 2026 AIWILD',
      distinction: {
        en: 'Oral Presentation (Top 1.22%)',
        zh: '口头报告（Top 1.22%）'
      }
    },
    badgeLogo: '/images/conference/ACL.svg.png',
    image: '/images/publications/advcua.png',
    alt: 'AdvCUA',
    authors: '<span class="highlight"><strong>Weidi Luo*</strong></span>, Qiming Zhang*, Tianyu Lu*, Xiaogeng Liu, CHIU Hung Chun, Siyuan Ma, Bin Hu, Yizhe Zhang, Xusheng Xiao, Yinzhi Cao, Zhen Xiang, Chaowei Xiao',
    title: {
      en: '<em>Your Harness is Not Secure: Benchmarking Real-world threat of Command Line Interface Agent</em>',
      zh: '<em>你的智能体执行框架并不安全：命令行界面智能体真实世界威胁基准评测</em>'
    },
    links: [
      { href: 'https://arxiv.org/abs/2510.06607', label: { en: '[Paper]', zh: '[论文]' } },
      { href: 'https://eddyluo.com/AdvCUA/', label: { en: '[Project Page]', zh: '[项目主页]' } },
      { href: 'https://github.com/EddyLuo1232/VRAP', label: { en: '[Code]', zh: '[代码]' } }
    ]
  },
  {
    id: 'doxing',
    badge: 'ICLR\'2026',
    presentation: {
      venue: 'ICCV Trustworthy FMs Workshop',
      distinction: {
        en: 'Oral Presentation',
        zh: '口头报告'
      }
    },
    badgeLogo: '/images/conference/ICLR.jpeg',
    image: '/images/publications/doxing_via_the_lens.png',
    alt: 'Doxing via the Lens',
    authors: '<span class="highlight"><strong>Weidi Luo*</strong></span>, Tianyu Lu*, Qiming Zhang*, Xiaogeng Liu, Bin Hu, Yue Zhao, Jieyu Zhao, Song Gao, Patrick McDaniel, Zhen Xiang, Chaowei Xiao',
    title: {
      en: '<em>Doxing via the Lens: Revealing Location-related Privacy Leakage on Multi-modal Large Reasoning Models</em>',
      zh: '<em>镜头中的开盒风险：揭示多模态大型推理模型中的位置相关隐私泄露</em>'
    },
    links: [
      { href: 'https://arxiv.org/pdf/2504.19373', label: { en: '[Paper]', zh: '[论文]' } },
      { href: 'https://doxbench.github.io/', label: { en: '[Project Page]', zh: '[项目主页]' } },
      { href: 'https://github.com/SaFo-Lab/DoxBench', label: { en: '[Code]', zh: '[代码]' } },
      { href: 'https://huggingface.co/datasets/MomoUchi/DoxBench', icon: 'huggingface', label: { en: '[Hugging Face Dataset]', zh: '[Hugging Face 数据集]' } },
      { href: 'https://mp.weixin.qq.com/s/_pDsKWz9f9rjXFHWN2UJ_A', label: { en: '[机器之心 Synced]', zh: '[机器之心 Synced]' } }
    ],
    stats: {
      en: '23,000+ views, 1,300+ shares',
      zh: '23,000+ 次浏览，1,300+ 次分享'
    }
  },
  {
    id: 'jailbreakv',
    stats: { en: '300+ citations', zh: '引用量 300+' },
    badge: 'COLM\'2024',
    badgeLogo: '/images/conference/COLM.png',
    image: '/images/publications/jbv.png',
    alt: 'JailBreakV-28K',
    authors: '<span class="highlight"><strong>Weidi Luo*</strong></span>, Siyuan Ma*, Xiaogeng Liu*, Xiaoyu Guo, Chaowei Xiao',
    title: {
      en: '<em>JailBreakV-28K: A Benchmark for Assessing the Robustness of MultiModal Large Language Models against Jailbreak Attacks</em>',
      zh: '<em>JailBreakV-28K：面向多模态大语言模型越狱攻击鲁棒性评估的基准</em>'
    },
    links: [
      { href: 'https://arxiv.org/abs/2404.03027', label: { en: '[Paper]', zh: '[论文]' } },
      { href: 'https://eddyluo1232.github.io/JailBreakV28K/', label: { en: '[Project Page]', zh: '[项目主页]' } },
      { href: 'https://github.com/EddyLuo1232/JailBreakV_28K', label: { en: '[Code]', zh: '[代码]' } },
      { href: 'https://huggingface.co/datasets/JailbreakV-28K/JailBreakV-28k', icon: 'huggingface', label: { en: '[Hugging Face Dataset]', zh: '[Hugging Face 数据集]' } }
    ],
    educationalUses: [
      {
        // Listed under More Materials for the November 21, 2024 class.
        label: { en: 'Course coverage (reading material): ', zh: '课程涵盖（阅读材料）：' },
        institution: { en: 'University of Maryland, College Park', zh: '马里兰大学帕克分校' },
        summary: { en: 'CMSC 818I · Fall 2024 · Course coverage', zh: 'CMSC 818I · 2024 秋季 · 课程涵盖' },
        context: {
          en: 'CMSC 818I: Large Language Models, Security, and Privacy (Fall 2024; Yizheng Chen)',
          zh: 'CMSC 818I：大语言模型、安全与隐私（2024 秋季；Yizheng Chen）'
        },
        href: 'https://surrealyz.github.io/classes/llmsec-fall24/llmsec.html'
      },
      {
        // UCR presenters and reading list: https://llm-vulnerability.github.io/
        label: { en: 'Covered in tutorial: ', zh: '教程介绍：' },
        institution: { en: 'University of California, Riverside', zh: '加州大学河滨分校' },
        summary: { en: 'ACL 2024 · Tutorial', zh: 'ACL 2024 · 教程介绍' },
        context: {
          en: 'ACL 2024 Tutorial: LLM Vulnerabilities (Multimodal Attacks)',
          zh: 'ACL 2024 大语言模型漏洞教程（多模态攻击）'
        },
        href: 'https://llm-vulnerability.github.io/slides/4-vlm-attack.pdf#page=29'
      },
      {
        // The project author's page documents student use, not instructor adoption.
        label: { en: 'Dataset used in a student project: ', zh: '学生课程项目使用数据集：' },
        institution: { en: 'University of California, Berkeley', zh: '加州大学伯克利分校' },
        summary: { en: 'DATASCI 207 · 2025 · Student project', zh: 'DATASCI 207 · 2025 · 学生课程项目' },
        context: {
          en: 'DATASCI 207: Applied Machine Learning (2025)',
          zh: 'DATASCI 207：应用机器学习（2025）'
        },
        href: 'https://oleksiilavrenin.ai/projects/jailbreak-detection/'
      }
    ],
    award: {
      en: '$20,000 SafeBench Award from Center for AI Safety',
      zh: 'Center for AI Safety $20,000 SafeBench 奖'
    },
    integrations: [
      {
        href: 'https://github.com/NVIDIA/garak',
        label: { en: 'NVIDIA/garak', zh: 'NVIDIA/garak' }
      },
      {
        href: 'https://github.com/microsoft/PyRIT',
        label: { en: 'Microsoft\'s PyRIT', zh: 'Microsoft\'s PyRIT' }
      }
    ]
  },
  {
    id: 'agrail',
    stats: { en: '100+ citations', zh: '引用量 100+' },
    badge: 'ACL\'2025',
    badgeLogo: '/images/conference/ACL.svg.png',
    image: '/images/publications/agrail.png',
    alt: 'AGrail',
    authors: '<span class="highlight"><strong>Weidi Luo</strong></span>, Shenghong Dai, Xiaogeng Liu, Suman Banerjee, Huan Sun, Muhao Chen, Chaowei Xiao',
    title: {
      en: '<em>AGrail: A Lifelong Agent Guardrail with Effective and Adaptive Safety Detection</em>',
      zh: '<em>AGrail：面向终身智能体的护栏与有效自适应安全检测</em>'
    },
    links: [
      { href: 'https://arxiv.org/abs/2502.11448', label: { en: '[Paper]', zh: '[论文]' } },
      { href: 'https://eddyluo1232.github.io/AGrail/', label: { en: '[Project Page]', zh: '[项目主页]' } },
      { href: 'https://github.com/EddyLuo1232/AGrail4Agent', label: { en: '[Code]', zh: '[代码]' } }
    ],
    // Course affiliation and reading list: https://agents4science.github.io/Class/
    // https://agents4science.github.io/Class/curriculum#lecture-11-failures-and-safety
    educationalUses: [
      {
        label: { en: 'Course coverage: ', zh: '课程涵盖：' },
        institution: { en: 'University of Chicago', zh: '芝加哥大学' },
        summary: { en: 'CMSC 35370 · Fall 2025 · Course coverage', zh: 'CMSC 35370 · 2025 秋季 · 课程涵盖' },
        context: {
          en: 'CMSC 35370: AI Agents for Science (Lecture 11: Failures and Safety)',
          zh: 'CMSC 35370：AI Agents for Science（第 11 讲：Failures and Safety）'
        },
        href: 'https://agents4science.github.io/Class/Assets/Lecture_11_web.pdf#page=55'
      }
    ]
  },
  {
    id: 'dynamic-safeguards',
    badge: 'NAACL\'2025',
    badgeLogo: '/images/conference/ACL.svg.png',
    image: '/images/publications/teaser.png',
    alt: 'Dynamic Safeguards',
    authors: '<span class="highlight"><strong>Weidi Luo*</strong></span>, He Cao*, Yu Wang, Zijing Liu, Aidan Wong, Bin Feng, Yuan Yao, Yu Li',
    title: {
      en: '<em>Dynamic Guided and Domain Applicable Safeguards for Enhanced Security in Large Language Models</em>',
      zh: '<em>面向大语言模型安全增强的动态引导与领域适配防护</em>'
    },
    links: [
      { href: 'https://arxiv.org/abs/2410.17922', label: { en: '[Paper]', zh: '[论文]' } },
      { href: 'https://github.com/IDEA-XL/G4D', label: { en: '[Code]', zh: '[代码]' } }
    ]
  },
  {
    id: 'autoredclaw',
    badge: 'ICLR\'2027',
    badgeLogo: '/images/conference/ICLR.jpeg',
    image: '/images/publications/autoredclaw.png',
    alt: 'AutoRedClaw pipeline overview from Figure 2',
    authors: 'Hao Li, Tongyan Hu, <span class="highlight"><strong>Weidi Luo</strong></span>, Shanghao Shi, Xiaogeng Liu, Aiden Suh, Yulong Cao, Ning Zhang, William Yeoh, Yevgeniy Vorobeychik, Chaowei Xiao',
    title: {
      en: '<em>AutoRedClaw: Automated Red-Teaming for Claw-Style Agents</em>',
      zh: '<em>AutoRedClaw：面向 Claw 类智能体的自动化红队测试</em>'
    },
    links: [
      { href: 'https://arxiv.org/pdf/2610.27244', label: { en: '[Paper]', zh: '[论文]' } },
      { href: 'https://github.com/SaFo-Lab/AutoRedClaw', label: { en: '[Code]', zh: '[代码]' } }
    ]
  },
  // Hidden from Selected Publications to focus on AI safety.
  /*
  {
    id: 'memory-reasoning',
    badge: 'ACL\'2025',
    badgeLogo: '/images/conference/ACL.svg.png',
    image: '/images/publications/overview.png',
    alt: 'Memory and Reasoning',
    authors: 'Mingyu Jin, <span class="highlight"><strong>Weidi Luo</strong></span>, Sitao Cheng, Xinyi Wang, Wenyue Hua, Ruixiang Tang, William Yang Wang, Yongfeng Zhang',
    title: {
      en: '<em>Disentangling Memory and Reasoning Ability in Large Language Models</em>',
      zh: '<em>解耦大语言模型中的记忆与推理能力</em>'
    },
    links: [
      { href: 'https://arxiv.org/abs/2411.13504', label: { en: '[Paper]', zh: '[论文]' } },
      { href: 'https://github.com/MingyuJ666/Disentangling-Memory-and-Reasoning', label: { en: '[Code]', zh: '[代码]' } }
    ]
  },
  */
  /*
  {
    id: 'cosmo',
    badge: 'CIKM\'2024',
    badgeLogo: '/images/conference/CIKM.png',
    image: '/images/publications/COSMO.png',
    alt: 'COSMO multimodal knowledge graph and model architecture',
    authors: 'Vardaan Pahuja, <span class="highlight"><strong>Weidi Luo</strong></span>, Yu Gu, Cheng-Hao Tu, Hong-You Chen, Tanya Berger-Wolf, Charles Stewart, Song Gao, Wei-Lun Chao, Yu Su',
    title: {
      en: '<em>Reviving the Context: Camera Trap Species Classification as Link Prediction on Multimodal Knowledge Graphs</em>',
      zh: '<em>重拾上下文：将相机陷阱物种分类转化为多模态知识图谱上的链接预测</em>'
    },
    links: [
      { href: 'https://arxiv.org/abs/2401.00608', label: { en: '[Paper]', zh: '[论文]' } },
      { href: 'https://osu-nlp-group.github.io/COSMO/', label: { en: '[Project Page]', zh: '[项目主页]' } },
      { href: 'https://github.com/OSU-NLP-Group/COSMO', label: { en: '[Code]', zh: '[代码]' } }
    ]
  },
  */
];

// Pre-prints
export const preprints: Publication[] = [
  {
    id: 'metagrail',
    badge: 'Arxiv',
    badgeLogo: '/images/conference/Arxiv.jpeg',
    image: '/images/publications/metagrail.png',
    alt: 'MetaGrail method overview showing the security knowledge base, foreground auditing, and background maintenance',
    authors: '<span class="highlight"><strong>Weidi Luo</strong></span>, Tianao Song, Hao Li, Xiaogeng Liu, Zixin Rao, Qiming Zhang, Yutao Wu, Zhaorun Chen, Mengqi Liao, Jooyoung Kim, Le Guan, Ning Zhang, Bo Li, Chaowei Xiao, Zhen Xiang',
    title: {
      en: '<em>MetaGrail: An Agent Guardrail via Meta-Reasoning over Meta-Knowledge</em>',
      zh: '<em>MetaGrail：基于元知识与元推理的智能体安全护栏</em>'
    },
    links: [
      { href: 'https://arxiv.org/pdf/2612.28644', label: { en: '[Paper]', zh: '[论文]' } },
      { href: 'https://eddyluo.com/MetaGrailDemo/', label: { en: '[Project Page]', zh: '[项目主页]' } }
    ]
  },
  {
    id: 'foodguardbench',
    badge: 'Arxiv',
    badgeLogo: '/images/conference/Arxiv.jpeg',
    image: '/images/publications/foodguardbench-20261013.jpg',
    alt: 'FoodGuardBench data construction pipeline and FoodGuard food-safety evaluation',
    authors: '<span class="highlight"><strong>Weidi Luo*</strong></span>, Xiaofei Wen*, Tenghao Huang*, Hao Li, Hongyi Wang, Zhen Xiang, Chaowei Xiao, Kristina Gligorić, Muhao Chen',
    title: {
      en: '<em>Cooking Up Risks: Benchmarking and Reducing Food Safety Risks in Large Language Models</em>',
      zh: '<em>烹调风险：大语言模型食品安全风险的基准评测与缓解</em>'
    },
    links: [
      { href: 'https://arxiv.org/pdf/2604.01444', label: { en: '[Paper]', zh: '[论文]' } },
      { href: 'https://github.com/tenghaohuang/FoodGuardBench', label: { en: '[Code]', zh: '[代码]' } },
      { href: 'https://huggingface.co/datasets/EddyLuo/FoodGuardBench', icon: 'huggingface', label: { en: '[Hugging Face Dataset]', zh: '[Hugging Face 数据集]' } }
    ]
  },
  {
    id: 'visual-roleplay',
    stats: { en: '100+ citations', zh: '引用量 100+' },
    badge: 'Arxiv',
    badgeLogo: '/images/conference/Arxiv.jpeg',
    image: '/images/publications/vrp.png',
    alt: 'Visual-RolePlay',
    authors: 'Siyuan Ma*, <span class="highlight"><strong>Weidi Luo*</strong></span>, Yu Wang, Xiaogeng Liu, Muhao Chen, Bo Li, Chaowei Xiao',
    title: {
      en: '<em>Visual-RolePlay: Universal Jailbreak Attack on MultiModal Large Language Models via Role-playing Image Character</em>',
      zh: '<em>Visual-RolePlay：通过角色扮演图像角色实现对多模态大语言模型的通用越狱攻击</em>'
    },
    links: [
      { href: 'https://arxiv.org/abs/2405.20773', label: { en: '[Paper]', zh: '[论文]' } },
      { href: 'https://github.com/SiyuanMaCS/VisualRoleplay', label: { en: '[Code]', zh: '[代码]' } }
    ]
  }
];
