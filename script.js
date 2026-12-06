// ============================================================
// recruit.hauzpedia.my — Bilingual UI, Motion & WhatsApp Booking
// ============================================================

(function () {
  const cfg = window.SITE_CONFIG || {};

  const I18N = {
    zh: {
      page_title: "Hauzpedia Recruit | 一杯咖啡，让你了解从零开始（KL 房产兼职 & 全职）",
      nav_system: "轮椅式 System",
      nav_tracks: "岗位模式",
      nav_calc: "收入参考",
      nav_honest: "真实情况",
      nav_faq: "常见问题",
      nav_cta: "预约面谈",

      hero_badge: "吉隆坡 KL 招募 · 兼职 Part-Time & 全职 Full-Time（非实习）",
      hero_title: "一杯咖啡，<br />让你了解<span class=\"hl-swash\">从零开始</span>。",
      hero_sub:
        "面向吉隆坡<strong>在读大学生（兼职）</strong>与<strong>应届毕业生（全职）</strong>。不用靠嘴皮子硬卖——我们有成熟完整的 <strong>Sales System，「轮椅式」带你做 Sales</strong>。约 20 分钟线下喝杯咖啡，当面把整套系统拆给你看。",
      hero_cta_primary: "约一杯咖啡 · 看整套 System →",
      hero_cta_secondary: "什么是「轮椅式」做 Sales？",
      pill_1: "✓ 现成 System 轮椅式做 Sales",
      pill_2: "✓ 不冲突大学课表",
      pill_3: "✓ RM0 隐藏入门费",
      pill_4: "✓ 欢迎带 1 位同学同行",

      card_kicker: "KL 线下见面说明",
      card_status: "本周开放预约",
      card_title: "20 分钟 KL 线下 Coffee Chat",
      card_desc: "不是高压审问式面试——像同行学长姐喝杯咖啡，直接把真实收入算法和起步路径摊开给你看。",
      card_item1_t: "现场拆解「轮椅式」Sales System",
      card_item1_d: "直接看获客流程、话术 SOP、佣金算法与新人前 30 天怎么照着跑。",
      card_item2_t: "公开地点，安全无压力",
      card_item2_d: "可约正规 KL 办公室，或你大学附近的星巴克/咖啡厅。",
      card_item3_t: "当场不逼单、不催签约",
      card_item3_d: "聊完回去慢慢考虑，觉得不适合也当交个行业朋友。",
      campus_label: "常见见面大学圈：",

      stat_1: "现成 SOP 轮椅式做 Sales",
      stat_2: "隐藏入门费 / 强制课程费",
      stat_3: "一杯咖啡了解从零开始",
      stat_4: "资深 Leader 全程陪跑成交",

      sys_label: "核心优势 · SYSTEM 带着你跑",
      sys_title: "为什么说我们是「轮椅式」做 Sales？",
      sys_sub:
        "传统做房产最难的是“不知道客户在哪、不知道怎么开口、没人带”。我们直接把最难的环节全部做成现成 <strong>System</strong>——零经验新人不用自己瞎撞墙，按步骤执行就能出结果。",
      sys1_tag: "不用街头硬拉",
      sys1_t: "现成获客 System",
      sys1_d:
        "提供验证过的小红书 / FB / 线上内容获客模板与精准流量打法，让真正有买房租房需求的客户主动来找你，社恐也能轻松起步。",
      sys2_tag: "不用临场硬编",
      sys2_t: "话术 & 资料库 SOP",
      sys2_d:
        "KL 热门楼盘对比、贷款计算、客户高频问题全部整理成标准话术库。你不需要死记硬背，照着 System 回复就能展现专业度。",
      sys3_tag: "不漏单不混乱",
      sys3_t: "标准化跟进流程",
      sys3_d:
        "客户问完之后第几天跟进、发什么资料、怎么约进 Showroom，全都有清晰节点提示。把时间花在刀刃上，读书兼职也能轻松兼顾。",
      sys4_tag: "新人不单打独斗",
      sys4_t: "Leader 陪跑 Close 单",
      sys4_d:
        "前几场客户面谈与 Showroom 讲解由资深 Leader 直接在旁边陪跑协助成交——你先负责把系统跑起来，实战中边赚佣金边学会。",
      sys_cta_t: "听文字不如亲眼看一次怎么运作",
      sys_cta_d: "约 20 分钟 KL 线下 Coffee Chat，我们直接把这套 System 的真实流程和新人上手案例摊开给你看。",
      sys_cta_btn: "约杯咖啡看 System →",

      tracks_label: "两种合作模式 · 明确非 Internship",
      tracks_title: "无论你在读还是刚毕业，都有清晰成长节奏",
      tracks_sub: "我们不招打杂盖章的免费实习生，而是直接带你上场做真实的 KL 房产咨询、社媒获客与 Showroom 成交。",

      pt_tag: "在读大学生首选",
      pt_title: "在校生兼职 · Property Advisor",
      pt_desc: "适合想在课余时间赚额外收入、提前积累销售与社交实战经验的 KL 大学生。",
      pt_l1: "<strong>完全围绕课表</strong>：平日空堂做线上获客，周末带看或跟单，考试周可暂停。",
      pt_l2: "<strong>现代数字获客</strong>：教你用小红书 / FB / 内容吸引精准买家，不用大太阳下派传单。",
      pt_l3: "<strong>高成长回报</strong>：业绩制提成，提前建立商业谈判能力与人脉，毕业无缝衔接。",
      pt_l4: "<strong>没车也能起步</strong>：前期带看可跟 Senior 拼车，或先做 MRT 沿线 Showroom 预约。",
      pt_btn: "预约了解 Part-Time 模式 →",

      ft_tag: "应届毕业生 / 准毕业生",
      ft_title: "应届生全职 · Junior Property Consultant",
      ft_desc: "适合不想拿 RM2,500–3,000 死薪水、愿意用 6–12 个月把销售与个人品牌跑通的毕业生。",
      ft_l1: "<strong>系统化新人训练营</strong>：从 KL 区域数据、银行贷款、项目讲解到成交话术全套教学。",
      ft_l2: "<strong>双线精准获客</strong>：依托 Hauzpedia 营销思维，手把手教你拿高意向买家，不靠盲打。",
      ft_l3: "<strong>实战带看陪跑</strong>：前几场客户面谈与 Showroom 讲解由 Leader 陪同协助成交。",
      ft_l4: "<strong>无上限职业天花板</strong>：高比例佣金 + 透明团队晋升路径，付出直接变成实力和收入。",
      ft_btn: "预约了解 Full-Time 模式 →",

      calc_label: "不画大饼 · 算一笔透明账",
      calc_title: "按 System 跑起来，一个月大概是什么节奏？",
      calc_desc:
        "拖动下面滑块，看看 KL 租房单与新项目单组合下的<strong>真实行业参考区间</strong>。我们不承诺“躺赚”，但你付出多少执行力，数字一算就清楚。",
      calc_pre_pt: "大学生兼职节奏",
      calc_pre_ft: "应届生全职节奏",
      calc_pre_pro: "高执行力冲刺",
      calc_rental_l: "每月租房成交（KL 公寓/房间）",
      calc_proj_l: "每月新项目 / 二手房成交",
      calc_out_kicker: "预估月度佣金参考区间",
      calc_effort_zero: "先从每周熟悉 System 起步（预约咖啡看路线图）",
      calc_effort_pt: "参考投入：约 1–2 小时/天（不冲突大学课表）",
      calc_effort_ft: "参考投入：全职稳定节奏 + 周末 Showroom 带看",
      calc_effort_pro: "参考投入：高执行力全职冲刺 + Leader 陪跑大单",
      calc_disclaimer:
        "* 以上为 KL 房产市场常见佣金模型参考，实际按楼盘佣金比例与个人成交结算，非固定底薪。约 20 分钟线下 Coffee Chat 现场看真实佣金明细表。",
      calc_cta: "约杯咖啡 · 现场看真实佣金明细 →",

      honest_label: "先说丑话，节约彼此时间",
      honest_title: "我们认真挑伙伴，不随便拉人头",
      honest_sub: "房产行业回报高，但绝对不是“躺着赚钱”。见面之前，先对照看看这行最真实的一面。",
      yes_title: "如果你是这样的人，非常欢迎聊一聊",
      yes_1: "不满足于死薪水，愿意为结果负责、追求看得见的成长回报。",
      yes_2: "虽然没经验（甚至有点内向），但执行力强、肯按方法一步步去做。",
      yes_3: "对小红书/短视频/房产营销感兴趣，或愿意帮客户解决买房租房问题。",
      yes_4: "人在 KL / 雪隆区，愿意约出来面对面聊 20 分钟互相了解。",
      no_title: "如果你期待这些，这行可能不适合你",
      no_1: "只想找一份准点打卡、不看业绩、稳拿固定月薪的文职工作。",
      no_2: "只想盖实习章交大学报告（我们不是 Internship 岗位）。",
      no_3: "不愿意花时间学习产品知识，或者发两条帖没客户就想放弃。",
      no_4: "完全抗拒与陌生人沟通、抗拒线下见面交流。",

      proc_label: "轻松 3 步",
      proc_title: "从看到网页到 KL 线下见面，只需不到 1 分钟",
      s1_t: "填 30 秒极简预约表",
      s1_d: "不需要先准备厚厚的 Resume，选一下你的大学、KL 方便区域和时段即可。",
      s2_t: "WhatsApp 敲定时间地点",
      s2_d: "提交后直接跳转 WhatsApp 确认 20 分钟见面时段；一个人紧张可以带 1 位朋友同行。",
      s3_t: "KL 线下 Coffee Chat",
      s3_d: "面对面拆解新手怎么起步、真实收入模型与日常工作，双方觉得合拍再决定是否加入。",

      book_label: "一杯咖啡 · 了解从零开始",
      book_title: "约一场 20 分钟的<br />KL 线下 Coffee Chat",
      book_lead:
        "不用担心零经验，直接来喝杯咖啡，看看我们的「轮椅式」Sales System 到底怎么带新人起步。咖啡我请，合不合适完全由你决定。",
      coffee_caption: "轻松无压力的 20 分钟咖啡面谈 · 欢迎带 1 位同学一起来！",
      perk1_t: "不需要先交正式简历",
      perk1_d: "我们更看重你的沟通态度与执行意愿。",
      perk3_t: "地点公开透明",

      f_name_label: "你的称呼 Name *",
      f_name_ph: "例如：Jason / 小敏",
      f_status_label: "你目前的状态 *（非实习）",
      f_st_pt: "在读大学生 (Part-Time)",
      f_st_ft: "应届毕业生 (Full-Time)",
      f_st_fy: "准毕业生 (先兼职后全职)",
      f_uni_label: "学校 University / College *",
      f_uni_ph: "点击上方学校，或直接输入你的学校",
      f_area_label: "方便的 KL 见面区域 *",
      f_time_label: "方便见面的时段 *",
      f_t_wdpm: "平日下午 (2pm - 6pm)",
      f_t_wdeve: "平日傍晚 (6pm - 8pm)",
      f_t_wepm: "周末下午 (1pm - 6pm)",
      f_t_flex: "时间弹性，WhatsApp 约",
      f_comp_label: "同行人数",
      f_c_solo: "我自己一个人来",
      f_c_friend: "带 1 位朋友一起来",
      f_note_label: "最想了解的问题（选填）",
      f_note_ph: "例如：没车能做吗 / 周末怎么排时间",
      f_submit: "打开 WhatsApp 确认面谈时间 →",
      f_or: "或者",
      f_cal_btn: "直接在线挑日历时间",
      f_copy: "无法跳转？复制预约内容手动发送",
      f_err_required: "请先填写你的称呼和学校名称哦。",
      f_copied: "已复制预约信息！你可以直接粘贴发送到 WhatsApp。",

      faq_label: "先打消你的顾虑",
      faq_title: "KL 大学生最常问的 6 个问题",
      q1: "1. 我完全没有房产或销售经验，甚至有点内向，能做吗？",
      a1: "完全可以。我们设计这套「轮椅式」Sales System 就是为了不靠天赋硬拼：线上获客有现成模板、回复客户有标准话术库、前期带看有 Leader 陪跑 Close 单。你不需要变成话痨推销员，只要肯按 System 一步步执行就能上手。",
      q2: "2. 我还在读大学，会不会影响上课、Assignment 和考试？",
      a2: "不会。Part-Time 模式是专门围绕学生课表设计的：平日课余花 1–2 小时回复线上咨询和发内容，周末安排带看或跟进；遇到 Final Exam 考试周提前说一声就可以专心备考。",
      q3: "3. 加入需要交入门费、押金，或者强制买课程吗？",
      a3: "不需要交任何所谓“入门费”或强制买高价课程。我们提供免费的内部新人培训与带教；所有关于正规房产注册（REN）或自选广告推广的规则，都会在线下面谈时 100% 透明说明。",
      q4: "4. 我在 KL 没有自己的车，可以做吗？",
      a4: "可以起步。初期很多工作可以通过线上获客、约客户到 MRT/LRT 附近的 Showroom 见面，或者在带看时与 Senior 拼车配合。等你开单赚到钱，再考虑买车也不迟。",
      q5: "5. 收入是怎么算的？有没有固定底薪？",
      a5: "房产顾问主要是高比例业绩提成制（Commission-based），属于多劳多得、上不封顶的模式，并不是固定底薪文职。具体的新项目/二手房/租房佣金比例和回款周期，我们会在 20 分钟线下 Coffee Chat 里拿真实数据算给你看。",
      q6: "6. 为什么一定要约出来面对面聊，不能纯线上聊完直接加入吗？",
      a6: "因为我们是 1 对 1 带教，时间精力有限，我们很认真挑选愿意一起成长的伙伴；同时对你来说，线下见个面看看带你的 Leader 真人靠不靠谱、团队氛围合不合拍，也比网上聊一百句更安心。欢迎带一个同学一起来！",

      footer_note: "recruit.hauzpedia.my · 吉隆坡大学生兼职 & 应届生全职招募",
      footer_main: "访问 hauzpedia.my 主站 ↗",
      float_wa: "WhatsApp 直接问问题",
      mobile_cta: "约 20 分钟咖啡面谈",
      mobile_wa: "WhatsApp 直聊"
    },

    en: {
      page_title: "Hauzpedia Recruit | One Coffee. See How to Start From Zero in KL",
      nav_system: "Our System",
      nav_tracks: "Tracks",
      nav_calc: "Income Guide",
      nav_honest: "Reality Check",
      nav_faq: "FAQ",
      nav_cta: "Book Coffee Chat",

      hero_badge: "Kuala Lumpur · Part-Time & Full-Time · Not an Internship",
      hero_title: "One Coffee.<br />See How to <span class=\"hl-swash\">Start From Zero</span>.",
      hero_sub:
        "Built for <strong>KL university students (Part-Time)</strong> &amp; <strong>fresh graduates (Full-Time)</strong>. Forget awkward cold-calling — we give you a proven <strong>Plug-and-Play Sales System</strong> that carries the heavy lifting from Day 1. Grab a 20-min KL Coffee Chat and see the whole system live.",
      hero_cta_primary: "Grab a Coffee · See Our System →",
      hero_cta_secondary: "How Our Sales System Works",
      pill_1: "✓ Plug-and-Play Sales System",
      pill_2: "✓ Flexible Around Uni Timetable",
      pill_3: "✓ RM0 Upfront Joining Fees",
      pill_4: "✓ Welcome to Bring 1 Friend",

      card_kicker: "KL Meet-Up Overview",
      card_status: "Slots Open This Week",
      card_title: "20-Min KL Coffee Chat",
      card_desc: "Not a stiff, intimidating panel interview — just a real, honest conversation to show you real numbers and how beginners start.",
      card_item1_t: "Live Walkthrough of Our Sales System",
      card_item1_d: "See our lead-gen workflow, script playbooks, commission math, and first 30-day SOP.",
      card_item2_t: "Safe, Public KL Locations",
      card_item2_d: "Meet at our official KL office or a public café near your campus.",
      card_item3_t: "Zero Pressure to Sign On the Spot",
      card_item3_d: "Take time to think after we chat. Even if you don't join, you leave with real industry insights.",
      campus_label: "Students we often meet from:",

      stat_1: "Plug-and-Play Sales SOP",
      stat_2: "Upfront Joining or Course Fees",
      stat_3: "One Coffee to Start From Zero",
      stat_4: "Senior Co-Closing & Mentorship",

      sys_label: "OUR EDGE · SYSTEM-DRIVEN SALES",
      sys_title: "Sales on Easy Mode — Powered by a Proven System",
      sys_sub:
        "The hardest part of real estate for beginners is guessing where leads come from and what to say. We turned every bottleneck into a repeatable <strong>System</strong> — so you follow the playbook instead of figuring it out blind.",
      sys1_tag: "No Cold-Calling",
      sys1_t: "Inbound Lead System",
      sys1_d:
        "Proven social content templates and digital workflows that attract real KL buyers and tenants directly to you — beginner and introvert friendly.",
      sys2_tag: "No Guessing",
      sys2_t: "Scripts & Project Playbook",
      sys2_d:
        "KL project comparisons, loan calculators, and client FAQ scripts are ready to use. Follow the SOP and sound sharp from Week 1.",
      sys3_tag: "Zero Chaos",
      sys3_t: "Step-by-Step Follow-Up Flow",
      sys3_d:
        "Know exactly when to follow up, what info to send, and how to book showroom visits — effortless to juggle alongside university classes.",
      sys4_tag: "Never Alone",
      sys4_t: "Senior Co-Closing Support",
      sys4_d:
        "Your first showroom presentations and negotiations are backed by an experienced leader right beside you — earn while you master the craft.",
      sys_cta_t: "Don't just read about it — see the system live",
      sys_cta_d: "Book a 20-minute KL Coffee Chat and we'll walk you through the actual workflow and beginner results over coffee.",
      sys_cta_btn: "Book Coffee to See System →",

      tracks_label: "Two Flexible Paths · Not an Academic Internship",
      tracks_title: "Whether you're still studying or just graduated",
      tracks_sub: "No unpaid admin intern work. You'll learn real KL property marketing, client advisory, and showroom closing.",

      pt_tag: "Best for Current Uni Students",
      pt_title: "Part-Time Property Advisor",
      pt_desc: "Designed for KL students who want extra income and real sales/marketing skills without sacrificing grades.",
      pt_l1: "<strong>Built around your timetable</strong>: handle online inquiries between classes, viewings on weekends, pause during finals.",
      pt_l2: "<strong>Modern digital lead-gen</strong>: learn social media & online inquiry workflows instead of standing under the sun handing out flyers.",
      pt_l3: "<strong>Real commission upside</strong>: earn while studying and build communication skills before graduation.",
      pt_l4: "<strong>No car? Still doable</strong>: start with MRT-accessible showrooms, online matching, or carpooling with seniors.",
      pt_btn: "Book Chat for Part-Time →",

      ft_tag: "Fresh Graduates / Final Year",
      ft_title: "Full-Time Junior Property Consultant",
      ft_desc: "For fresh grads who don't want to stay stuck at a flat RM2,500–3,000 salary and are ready to build real earning power.",
      ft_l1: "<strong>Structured onboarding</strong>: KL market data, loan basics, project pitching, and negotiation playbooks.",
      ft_l2: "<strong>Inbound client system</strong>: powered by Hauzpedia's digital marketing mindset to attract genuine buyers.",
      ft_l3: "<strong>Shadowing & co-closing</strong>: seniors join your early viewings and showroom meetings to help you close.",
      ft_l4: "<strong>Uncapped career growth</strong>: high commission tiers + clear path to building your own team.",
      ft_btn: "Book Chat for Full-Time →",

      calc_label: "Transparent Math · Zero Hype",
      calc_title: "What Does a Realistic Monthly Rhythm Look Like?",
      calc_desc:
        "Slide below to explore typical KL rental & new-project commission ranges once you run the <strong>System</strong> consistently. No overnight promises — just transparent math.",
      calc_pre_pt: "Uni Part-Time Pace",
      calc_pre_ft: "Fresh Grad Full-Time",
      calc_pre_pro: "High-Execution Sprint",
      calc_rental_l: "Monthly Rental Closings (KL Condo / Room)",
      calc_proj_l: "Monthly New Project / Subsale Closings",
      calc_out_kicker: "Estimated Monthly Commission Reference",
      calc_effort_zero: "Start by learning the System — grab a coffee to see the roadmap",
      calc_effort_pt: "Typical pace: ~1–2 hrs/day around uni lectures",
      calc_effort_ft: "Typical pace: Consistent Full-Time + weekend showrooms",
      calc_effort_pro: "Typical pace: Full-Time sprint + senior co-closing",
      calc_disclaimer:
        "* Indicative KL real estate commission range for illustration only (commission-based, not fixed salary). We walk through exact project tiers live during the 20-min Coffee Chat.",
      calc_cta: "Grab a Coffee · See Exact Commission Tiers →",

      honest_label: "Radical Honesty First",
      honest_title: "We'd rather filter early than waste your time",
      honest_sub: "Real estate has high upside, but it is NOT easy money. Here's who thrives — and who shouldn't apply.",
      yes_title: "You'll probably enjoy this if you…",
      yes_1: "Want performance-based income instead of a capped entry-level paycheck.",
      yes_2: "Have zero experience (even introverted!) but are coachable and willing to execute.",
      yes_3: "Enjoy social media/content marketing or helping people solve big property decisions.",
      yes_4: "Are based in KL / Klang Valley and open to a 20-minute face-to-face coffee chat.",
      no_title: "This is NOT for you if you…",
      no_1: "Only want a fixed monthly salary for clocking in 9-to-5 regardless of results.",
      no_2: "Just need a university internship logbook chop (this is not an internship).",
      no_3: "Expect overnight commissions without putting in consistent weekly effort.",
      no_4: "Dislike talking to new people or meeting clients face-to-face.",

      proc_label: "Simple 3-Step Flow",
      proc_title: "From reading this page to meeting in KL takes under 1 minute",
      s1_t: "30-Sec Quick Form",
      s1_d: "No formal resume needed upfront. Just pick your uni, preferred KL area, and time window.",
      s2_t: "Confirm on WhatsApp",
      s2_d: "Tap submit to confirm a 20-min slot on WhatsApp. Nervous coming alone? Bring a friend along.",
      s3_t: "20-Min KL Coffee Chat",
      s3_d: "Walk through real numbers, beginner roadmap, and Q&A. Only join if it genuinely makes sense for you.",

      book_label: "One Coffee · Start From Zero",
      book_title: "Grab a 20-Min<br />KL Coffee Chat",
      book_lead:
        "No experience needed — come grab a coffee and see how our plug-and-play Sales System helps complete beginners start smoothly. Coffee's on us, zero obligation.",
      coffee_caption: "Relaxed 20-minute KL café chat · Welcome to bring 1 friend along!",
      perk1_t: "No Resume Required First",
      perk1_d: "Attitude and coachability matter way more than a 2-page PDF.",
      perk3_t: "Public & Transparent Meetup",

      f_name_label: "Your Name *",
      f_name_ph: "e.g. Jason / Chloe",
      f_status_label: "Current Status * (Not Internship)",
      f_st_pt: "Current Uni Student (Part-Time)",
      f_st_ft: "Fresh Graduate (Full-Time)",
      f_st_fy: "Final Year (Part-Time → Full-Time)",
      f_uni_label: "University / College *",
      f_uni_ph: "Tap a campus above or type your university",
      f_area_label: "Preferred KL Meetup Area *",
      f_time_label: "Preferred Time Slot *",
      f_t_wdpm: "Weekday Afternoon (2pm - 6pm)",
      f_t_wdeve: "Weekday Evening (6pm - 8pm)",
      f_t_wepm: "Weekend Afternoon (1pm - 6pm)",
      f_t_flex: "Flexible — let's arrange on WhatsApp",
      f_comp_label: "Coming Solo or +1?",
      f_c_solo: "Just myself",
      f_c_friend: "Bringing 1 friend along",
      f_note_label: "Anything you want to ask? (Optional)",
      f_note_ph: "e.g. No car yet / Weekend schedule",
      f_submit: "Open WhatsApp to Confirm Slot →",
      f_or: "or",
      f_cal_btn: "Pick an exact time on Calendar",
      f_copy: "WhatsApp didn't open? Copy booking message instead",
      f_err_required: "Please enter your name and university first.",
      f_copied: "Booking details copied! Paste and send on WhatsApp.",

      faq_label: "Clear Answers, No Fluff",
      faq_title: "6 Questions KL Students Always Ask",
      q1: "1. I have zero sales experience and I'm a bit introverted. Can I still do this?",
      a1: "Yes — that's literally why we built our Plug-and-Play Sales System. Inbound templates bring inquiries to you, ready-made SOP scripts guide your replies, and seniors co-close your early showroom visits. You don't need to be a loud extrovert; just follow the system consistently.",
      q2: "2. I'm still in university. Will this clash with classes, assignments, or exams?",
      a2: "No. Our Part-Time track is built around student timetables. Spend 1–2 flexible hours on weekdays handling online replies/content, do viewings on weekends, and take a break during final exam weeks.",
      q3: "3. Do I have to pay any upfront joining fee, deposit, or buy expensive courses?",
      a3: "No upfront joining fees or paid internal courses. In-house training and mentorship are free. Any official regulatory steps (like REN registration later on) or optional ad budgets are explained 100% transparently during the coffee chat.",
      q4: "4. I don't own a car in KL yet. Is that a dealbreaker?",
      a4: "Not at all. Many beginners start with MRT/LRT-accessible showrooms, online lead handling, and carpooling with seniors for joint viewings until they earn enough for their own transport.",
      q5: "5. How does income work? Is there a fixed basic salary?",
      a5: "This is a commission-based role with high upside rather than a fixed-salary admin job. During the 20-minute Coffee Chat, we'll walk through real commission breakdowns across new projects, subsale, and rentals so you know exact timelines and expectations.",
      q6: "6. Why meet face-to-face instead of onboarding purely online?",
      a6: "Because we mentor newcomers 1-on-1 and only work with people who are genuinely committed. Meeting in person also lets you see who you're working with and verify our team culture for yourself. Feel free to bring a classmate!",

      footer_note: "recruit.hauzpedia.my · KL Property Recruitment for Uni Students & Fresh Grads",
      footer_main: "Visit hauzpedia.my ↗",
      float_wa: "Quick WhatsApp Question",
      mobile_cta: "Book 20-Min Coffee Chat",
      mobile_wa: "WhatsApp Us"
    }
  };

  // URL parameter support: ?lang=en|zh, ?track=parttime|fulltime|finalyear, ?src=xhs|fb|tiktok
  const urlParams = new URLSearchParams(window.location.search);
  const paramLang = (urlParams.get("lang") || "").toLowerCase();
  const paramTrack = (urlParams.get("track") || "").toLowerCase();
  const trafficSource = (urlParams.get("src") || urlParams.get("utm_source") || "").trim();

  let currentLang =
    paramLang === "en" || paramLang === "zh"
      ? paramLang
      : cfg.defaultLang === "en"
        ? "en"
        : "zh";

  const scrollProgress = document.getElementById("scrollProgress");
  const navbar = document.getElementById("navbar");
  const langToggleBtn = document.getElementById("langToggle");
  const areaSelect = document.getElementById("areaSelect");
  const officeDisplay = document.getElementById("officeLocationDisplay");
  const statusInput = document.getElementById("statusInput");
  const statusChips = document.querySelectorAll('[data-radio-group="status"] .chip');
  const uniChips = document.querySelectorAll("#uniQuickChips .chip-sm");
  const uniInput = document.getElementById("universityInput");
  const bookingForm = document.getElementById("bookingForm");
  const formError = document.getElementById("formError");
  const copyMsgBtn = document.getElementById("copyMsgBtn");
  const copyFeedback = document.getElementById("copyFeedback");
  const calendarFallback = document.getElementById("calendarFallback");
  const calendarLink = document.getElementById("calendarLink");
  const socialLinksEl = document.getElementById("socialLinks");
  const mainSiteLink = document.getElementById("mainSiteLink");
  const floatingWaBtn = document.getElementById("floatingWaBtn");
  const mobileWaDirect = document.getElementById("mobileWaDirect");
  const rentalRange = document.getElementById("rentalRange");
  const projectRange = document.getElementById("projectRange");
  const rentalCountVal = document.getElementById("rentalCountVal");
  const projectCountVal = document.getElementById("projectCountVal");
  const calcAmountDisplay = document.getElementById("calcAmountDisplay");
  const calcEffortDisplay = document.getElementById("calcEffortDisplay");
  const presetBtns = document.querySelectorAll(".preset-btn");

  const cleanPhoneGlobal = String(cfg.whatsappNumber || "").replace(/[^0-9]/g, "");

  function updateDirectWhatsAppLinks(lang) {
    const recruiter = cfg.recruiterName || "Hauzpedia Team";
    const srcTag = trafficSource ? ` [${trafficSource}]` : "";
    const quickText =
      lang === "zh"
        ? `Hi ${recruiter}，我在 recruit.hauzpedia.my${srcTag} 看到 KL 房产招募，有几个问题想简单了解下，也想约时间喝杯咖啡聊聊！`
        : `Hi ${recruiter}, I found recruit.hauzpedia.my${srcTag} and have a quick question about the KL Property role / 20-min Coffee Chat!`;
    const href = `https://wa.me/${cleanPhoneGlobal}?text=${encodeURIComponent(quickText)}`;
    if (floatingWaBtn) floatingWaBtn.href = href;
    if (mobileWaDirect) mobileWaDirect.href = href;
  }

  // ---------------- Interactive Income & Rhythm Simulator ----------------
  function formatRM(num) {
    return num.toLocaleString("en-MY");
  }

  function updateCalculator() {
    if (!rentalRange || !projectRange) return;
    const rentals = Number(rentalRange.value);
    const projects = Number(projectRange.value);
    const unitLabel = currentLang === "zh" ? " 单" : rentals === 1 ? " deal" : " deals";
    const projUnitLabel = currentLang === "zh" ? " 单" : projects === 1 ? " deal" : " deals";

    rentalCountVal.textContent = `${rentals}${unitLabel}`;
    projectCountVal.textContent = `${projects}${projUnitLabel}`;

    // Realistic KL market commission reference (Rental: RM1,000–1,800/deal, Project/Subsale: RM4,500–8,500/deal)
    const minEst = rentals * 1000 + projects * 4500;
    const maxEst = rentals * 1800 + projects * 8500;

    if (minEst === 0 && maxEst === 0) {
      calcAmountDisplay.textContent = currentLang === "zh" ? "从第 1 单起步" : "Start Your 1st Deal";
    } else {
      calcAmountDisplay.textContent = `RM ${formatRM(minEst)} – ${formatRM(maxEst)}`;
    }

    const dict = I18N[currentLang];
    let effortKey = "calc_effort_pt";
    if (rentals === 0 && projects === 0) {
      effortKey = "calc_effort_zero";
    } else if (projects >= 2 || (projects >= 1 && rentals >= 3)) {
      effortKey = "calc_effort_pro";
    } else if (projects >= 1 || rentals >= 4) {
      effortKey = "calc_effort_ft";
    }
    calcEffortDisplay.textContent = dict[effortKey];
  }

  const PRESETS = {
    student: { rentals: 2, projects: 0 },
    freshgrad: { rentals: 2, projects: 1 },
    hustle: { rentals: 3, projects: 2 }
  };

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-preset");
      const preset = PRESETS[key];
      if (!preset) return;
      rentalRange.value = String(preset.rentals);
      projectRange.value = String(preset.projects);
      presetBtns.forEach((b) => b.classList.toggle("active", b === btn));
      updateCalculator();
    });
  });

  [rentalRange, projectRange].forEach((slider) => {
    if (!slider) return;
    slider.addEventListener("input", () => {
      presetBtns.forEach((b) => b.classList.remove("active"));
      updateCalculator();
    });
  });

  if (cfg.mainSiteUrl && mainSiteLink) {
    mainSiteLink.href = cfg.mainSiteUrl;
  }

  // Optional Calendar Link
  if (cfg.bookingCalendarUrl && cfg.bookingCalendarUrl.trim() !== "") {
    calendarFallback.hidden = false;
    calendarLink.href = cfg.bookingCalendarUrl.trim();
  }

  // Optional Social Links
  if (cfg.socials && socialLinksEl) {
    const items = [
      { key: "xiaohongshu", label: "小红书" },
      { key: "instagram", label: "Instagram" },
      { key: "tiktok", label: "TikTok" }
    ];
    items.forEach(({ key, label }) => {
      if (cfg.socials[key]) {
        const a = document.createElement("a");
        a.href = cfg.socials[key];
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = label;
        socialLinksEl.appendChild(a);
      }
    });
  }

  // ---------------- Scroll Progress & Sticky Shadow ----------------
  function handleScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;
    if (navbar) navbar.classList.toggle("scrolled", scrollTop > 12);
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // ---------------- Scroll Reveal & Count-Up Counters ----------------
  const revealEls = document.querySelectorAll(".reveal");
  const countEls = document.querySelectorAll("[data-count-to]");

  function animateCounter(el) {
    if (el.dataset.counted === "1") return;
    el.dataset.counted = "1";
    const target = Number(el.dataset.countTo || 0);
    const prefix = el.dataset.countPrefix || "";
    const suffix = el.dataset.countSuffix || "";
    if (target === 0) {
      el.textContent = `${prefix}0${suffix}`;
      return;
    }
    const duration = 900;
    const startTime = performance.now();
    function tick(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      el.textContent = `${prefix}${value}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            const counter = entry.target.querySelector("[data-count-to]");
            if (counter) animateCounter(counter);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    countEls.forEach(animateCounter);
  }

  // ---------------- Language System ----------------
  function populateAreas(lang) {
    const prevValue = areaSelect.value;
    areaSelect.innerHTML = "";
    const areas =
      Array.isArray(cfg.meetupAreas) && cfg.meetupAreas.length
        ? cfg.meetupAreas
        : [{ id: "kl", zh: "Kuala Lumpur 市区", en: "Kuala Lumpur City" }];

    areas.forEach((area) => {
      const opt = document.createElement("option");
      opt.value = area.id;
      opt.textContent = area[lang] || area.zh || area.en;
      areaSelect.appendChild(opt);
    });

    if (prevValue && [...areaSelect.options].some((o) => o.value === prevValue)) {
      areaSelect.value = prevValue;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    document.title = dict.page_title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    if (officeDisplay && cfg.officeAreaText) {
      officeDisplay.textContent = cfg.officeAreaText[lang] || cfg.officeAreaText.zh || "Kuala Lumpur";
    }

    populateAreas(lang);
    updateDirectWhatsAppLinks(lang);
    updateCalculator();
    langToggleBtn.textContent = lang === "zh" ? "Switch to EN" : "切换中文";
    copyFeedback.textContent = "";
    formError.hidden = true;
  }

  langToggleBtn.addEventListener("click", () => {
    applyLanguage(currentLang === "zh" ? "en" : "zh");
  });

  // ---------------- Interactive Form Chips ----------------
  function setStatus(value) {
    statusInput.value = value;
    statusChips.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-value") === value);
    });
  }

  statusChips.forEach((btn) => {
    btn.addEventListener("click", () => {
      setStatus(btn.getAttribute("data-value"));
    });
  });

  document.querySelectorAll("[data-select-status]").forEach((link) => {
    link.addEventListener("click", () => {
      const val = link.getAttribute("data-select-status");
      if (val) setStatus(val);
    });
  });

  uniChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const uniName = chip.getAttribute("data-uni");
      uniInput.value = uniName;
      uniChips.forEach((c) => c.classList.toggle("active", c === chip));
    });
  });

  uniInput.addEventListener("input", () => {
    const typed = uniInput.value.trim().toLowerCase();
    uniChips.forEach((c) => {
      c.classList.toggle("active", c.getAttribute("data-uni").toLowerCase() === typed);
    });
  });

  // ---------------- WhatsApp Booking Builder ----------------
  function buildBookingMessage() {
    const name = document.getElementById("candidateName").value.trim();
    const uni = uniInput.value.trim();
    const statusVal = statusInput.value;
    const areaText = areaSelect.options[areaSelect.selectedIndex]?.textContent || "KL";
    const timeSelect = document.getElementById("timeSelect");
    const timeText = timeSelect.options[timeSelect.selectedIndex]?.textContent || "";
    const compSelect = document.getElementById("companionSelect");
    const compText = compSelect.options[compSelect.selectedIndex]?.textContent || "";
    const note = document.getElementById("noteInput").value.trim();
    const recruiter = cfg.recruiterName || "Hauzpedia Team";

    const statusLabels = {
      zh: {
        parttime: "在读大学生 (Part-Time)",
        fulltime: "应届毕业生 (Full-Time)",
        finalyear: "准毕业生 (先兼职后全职)"
      },
      en: {
        parttime: "Current Uni Student (Part-Time)",
        fulltime: "Fresh Graduate (Full-Time)",
        finalyear: "Final Year (Part-Time -> Full-Time)"
      }
    };

    const statusLabel = statusLabels[currentLang][statusVal] || statusVal;

    if (currentLang === "zh") {
      const lines = [
        `Hi ${recruiter}，我在 recruit.hauzpedia.my 看到 KL Property 招募，想预约 20 分钟线下 Coffee Chat：`,
        `• 称呼：${name}`,
        `• 状态：${statusLabel}`,
        `• 学校：${uni}`,
        `• 方便区域：${areaText}`,
        `• 方便时段：${timeText}`,
        `• 同行：${compText}`
      ];
      if (note) lines.push(`• 想了解：${note}`);
      if (trafficSource) lines.push(`• 来源：${trafficSource}`);
      lines.push("请问这周哪一天方便安排？");
      return lines.join("\n");
    }

    const lines = [
      `Hi ${recruiter}, I saw the KL Property recruitment page on recruit.hauzpedia.my and would like to book a 20-min Coffee Chat:`,
      `• Name: ${name}`,
      `• Status: ${statusLabel}`,
      `• University: ${uni}`,
      `• Preferred KL Area: ${areaText}`,
      `• Preferred Time: ${timeText}`,
      `• Coming: ${compText}`
    ];
    if (note) lines.push(`• Question: ${note}`);
    if (trafficSource) lines.push(`• Source: ${trafficSource}`);
    lines.push("Let me know which slot works this week!");
    return lines.join("\n");
  }

  function validateForm() {
    const name = document.getElementById("candidateName").value.trim();
    const uni = uniInput.value.trim();
    if (!name || !uni) {
      formError.textContent = I18N[currentLang].f_err_required;
      formError.hidden = false;
      return false;
    }
    formError.hidden = true;
    return true;
  }

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const msg = buildBookingMessage();
    const cleanPhone = String(cfg.whatsappNumber || "").replace(/[^0-9]/g, "");
    const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  copyMsgBtn.addEventListener("click", async () => {
    if (!validateForm()) return;
    const msg = buildBookingMessage();
    try {
      await navigator.clipboard.writeText(msg);
      copyFeedback.textContent = I18N[currentLang].f_copied;
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = msg;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      copyFeedback.textContent = I18N[currentLang].f_copied;
    }
  });

  if (["parttime", "fulltime", "finalyear"].includes(paramTrack)) {
    setStatus(paramTrack);
  }

  applyLanguage(currentLang);
})();
