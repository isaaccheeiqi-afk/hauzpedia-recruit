// ============================================================
// recruit.hauzpedia.my - Quick Configuration
// 上线前只需修改这里的信息即可！
// ============================================================

window.SITE_CONFIG = {
  // 1. 品牌与主站链接
  brandName: "Hauzpedia",
  mainSiteUrl: "https://hauzpedia.my",

  // 2. 负责面试/面谈的联系人称呼
  recruiterName: "Isaac",

  // 3. 你的 WhatsApp 号码（马来西亚格式：60 + 去掉开头 0 的手机号，不要加 + 或空格）
  // 例如：012-345 6789 -> 填写 "60123456789"
  whatsappNumber: "601154319108",

  // 4. 可选：如果你有 Cal.com 或 Calendly 免费预约链接，填在这里；留空则默认走 WhatsApp 预约
  bookingCalendarUrl: "",

  // 5. 默认显示语言："zh"（中文）或 "en"（英文）
  defaultLang: "zh",

  // 6. 可供学生选择的 KL 线下见面区域
  meetupAreas: [
    { id: "setapak", zh: "Setapak / Wangsa Maju / KL City", en: "Setapak / Wangsa Maju / KL City" },
    { id: "cheras", zh: "Cheras / Sungai Long / Mahkota Cheras", en: "Cheras / Sungai Long / Mahkota Cheras" },
    { id: "pj_subang", zh: "PJ / Subang / Sunway", en: "PJ / Subang / Sunway" },
    { id: "office", zh: "直接到我们 KL 办公室参观聊聊", en: "Visit our KL Office directly" }
  ],

  // 7. 办公区域说明
  officeAreaText: {
    zh: "Kuala Lumpur（正规办公室 / 或大学附近星巴克与咖啡厅）",
    en: "Kuala Lumpur (Official Office or public café near your campus)"
  },

  // 8. 社媒链接（可选，填了就会在页脚显示）
  socials: {
    xiaohongshu: "",
    instagram: "",
    tiktok: ""
  }
};
