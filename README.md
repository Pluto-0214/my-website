# 谭程的个人主页 + 恐鬼症中文 Wiki

这是“个人介绍网站 + 恐鬼症中文 Wiki”的课程项目，也是持续维护的个人站点。

## 访问地址

- 个人主页：<http://47.109.63.234/>
- 恐鬼症中文 Wiki：<http://47.109.63.234/wiki/>
- GitHub 仓库：<https://github.com/Pluto-0214/my-website>

## 当前状态

- 个人主页、Wiki 首页、鬼魂图鉴、道具图鉴和详情页均已完成
- 鬼魂图鉴包含 15 只鬼魂，支持证据多选筛选和中英文搜索
- 道具图鉴包含 7 个道具，支持类型筛选和中英文搜索
- 当前构建生成 29 个静态页面（含 404 和 2 个项目详情页）
- 已部署到阿里云轻量应用服务器，使用 Ubuntu 24.04 + Nginx 1.24.0 托管
- Git 保留分阶段提交历史，并打有 `v0.1.0`、`v0.1.1` 标签

## 技术栈

- Astro 7
- Markdown + gray-matter + marked
- 原生 CSS + 少量原生 JavaScript
- 个人主页标题字体：ZCOOL KuaiLe（SIL OFL 1.1，自托管于 `public/fonts/`）
- 无后端、无数据库、无登录
- 构建产物为静态 `dist/`，由 Nginx 托管

## 本地运行

```bash
npm install
npm run dev
```

默认地址：`http://127.0.0.1:4321/`

构建静态文件：

```bash
npm run build
```

产物在 `dist/`。

## 页面结构

```text
/                         个人主页
/wiki/                    恐鬼症 Wiki 首页
/wiki/ghosts/             鬼魂图鉴（15 只，支持证据筛选）
/wiki/ghosts/<slug>/      鬼魂详情
/wiki/items/              道具图鉴（7 个）
/wiki/items/<slug>/       道具详情
/projects/edu-system/     Java + Spring Boot + Vue 教务管理系统详情
/projects/ai-video/       AI 视频作品《画》详情
```

个人主页包含：关于、教育背景、技能、项目经历、联系。  
项目经历展示：恐鬼症中文 Wiki、Java + Spring Boot + Vue 教务管理系统、AI 视频作品《画》；后两个项目都有站内详情页。

## 内容维护

Wiki 内容全部是 Markdown：

```text
src/content/ghosts/*.md
src/content/items/*.md
```

鬼魂 frontmatter 主要字段：

```yaml
title: 雾影
englishName: Deogen
slug: deogen
order: 6
evidence: [spirit-box, writing, dots]
status: complete
summary: 一句话摘要
sources: [来源 1, 来源 2]
```

道具 frontmatter 主要字段：

```yaml
title: 熏香
englishName: Incense
slug: incense
category: 防御
price: 4 个 / $15
status: review
tiers:
  - level: 一级
    unlock: 9 级
    detail: 范围 3 米，燃烧 5 秒
```

新增条目时，复制一份 Markdown，修改 `slug`、`title`、`order` 和正文即可。页面路由会自动生成。

## 当前资料状态

- 首批 15 只鬼魂：4 只资料较完整，11 只标记“资料整理中”
- 首批 7 个道具：全部完成页面，标记“待复核”
- 资料基线：2026-10-09 内容更新，Steam Build `25811160`
- 2026-11-24 游戏更新后，证据、价格和数值需要逐项复核
- 不加“新鬼”标签

Bilibili 原文在访问时返回验证码，当前内容主要基于：

1. 用户提供的鬼魂/道具参考图
2. 恐鬼症 BWIKI 的鬼魂图鉴
3. 公开社区资料

所有待核对页面都保留了资料状态，不会把未确认内容写成“已确认”。

## 个人主页信息

- 姓名：谭程
- 学校：四川传媒学院
- 邮箱：417924208@qq.com
- GitHub：<https://github.com/Pluto-0214>
- 所在地：不在页面展示

个人主页中的学校、GitHub、示例项目链接等占位信息已经替换或清理。

## 部署

服务器信息、发布步骤、备份与回滚方法见 [`docs/deploy.md`](docs/deploy.md)。

当前实际部署流程：

1. 本地执行 `npm run build`
2. 将 `dist/` 打包为 zip
3. 通过 SSH/SFTP 上传到服务器
4. 备份 `/var/www/portfolio`
5. 解压到 staging 目录并校验新页面
6. 替换站点目录、修正权限、执行 `nginx -t` 和 `systemctl reload nginx`
7. 用 `curl` 和浏览器验证

## 文档

- [项目方案](docs/00-plan.md)
- [开发日志](docs/dev-log.md)
- [部署说明](docs/deploy.md)
- [Wiki 内容模型](docs/wiki-content-model.md)
- [资料来源与版权说明](docs/wiki-sources.md)

## 下一步

1. 核对 2026-11-24 新版本的数据
2. 补齐 11 只鬼魂的资料
3. 继续补充教务管理系统和 AI 视频的项目截图与说明
4. 继续做域名、ICP、HTTPS 和自动部署
5. 用自己截取的游戏截图替换后续内容中的占位图
