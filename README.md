# recruit.hauzpedia.my — KL 大学生兼职 & 应届生全职招聘页

与 `hauzpedia.my` 保持完全一致的品牌视觉系统（主蓝 `#1e5bb8`、高光蓝 `#5b8def`、深海蓝渐变 `#0b1a33 → #153f82`、`#151a21` 深色数据带与页脚、`Manrope` + `Noto Sans SC` 字体），内置 KL 实景氛围照片、丝滑进场与滚动动效、中英双语切换及 WhatsApp 一键预约流程。

---

## 一、上线前必改（只改 1 个文件）

打开 `config.js` 填写你的真实联系方式：
1. `recruiterName`：你的称呼（学生点 WhatsApp 时会直接称呼你）
2. `whatsappNumber`：马来西亚 WhatsApp 号码（格式：`60123456789`，不要加 `+` 或空格）
3. `meetupAreas`：你常约学生见面的 KL 区域
4. `bookingCalendarUrl`（可选）：如果你有免费的 [Cal.com](https://cal.com) 日历链接，填进去就会自动显示「在线挑时间」入口

> 以后拍了你自己的真实团队/展厅合照，直接替换 `images/` 目录下的同名图片即可无缝更新！

---

## 二、如何免费绑定到 `recruit.hauzpedia.my`（Cloudflare Pages）

1. 打开 [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Upload assets**。
2. 项目名填 `hauzpedia-recruit`，把整个 `kl-property-recruitment` 文件夹拖进去并点击 **Deploy site**。
3. 部署完成后，点进项目顶部的 **Custom domains** → **Set up a custom domain** → 输入 `recruit.hauzpedia.my`。
4. 如果 `hauzpedia.my` 的 DNS 本身就在 Cloudflare：点一下确认，Cloudflare 会自动添加 `CNAME` 记录并签发免费 HTTPS 证书，1 分钟内生效！
   - 如果 DNS 在其他域名商：在 DNS 管理面板手动加一条记录：
     - Type: `CNAME`
     - Name: `recruit`
     - Target: `hauzpedia-recruit.pages.dev`
5. 最后在 `hauzpedia.my` 主站 Footer 加一个普通的 `Careers / Join Us` 链接指向 `https://recruit.hauzpedia.my`，并在 Google Search Console 请求编入索引即可。
