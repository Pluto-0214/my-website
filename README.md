# 谭程的个人主页

这是谭程的个人介绍网站，用来展示教育背景、技能、项目经历和联系方式。网站使用 Astro 构建，部署在阿里云服务器上，代码托管在 GitHub。

恐鬼症中文 Wiki 是项目经历中的一个长期项目，作为个人主页的延伸内容，不是整个仓库的唯一主题。

## 访问地址

- 个人主页：<http://47.109.63.234/>
- GitHub 仓库：<https://github.com/Pluto-0214/my-website>

## 项目内容

个人主页包含：

- 关于我
- 教育背景：四川传媒学院本科、四川文化传媒职业学院专科
- 技能
- 项目经历
- 联系方式

项目经历展示：

- **教务管理系统**：Java + Spring Boot + Vue 课程项目
- **AI 视频作品《画》**：使用 AI 工具制作的视频
- **恐鬼症中文 Wiki**：用 Markdown 维护的游戏资料项目

教务管理系统和 AI 视频都有站内详情页：

- `/projects/edu-system/`
- `/projects/ai-video/`

## 当前状态

- 个人主页已完成并上线
- 项目卡片已补充图片、视频封面和可点击入口
- 个人主页和 Wiki 共用一个 Astro 项目
- 当前构建生成 29 个静态页面（含 404 和项目详情页）
- 已部署到阿里云轻量应用服务器，使用 Ubuntu 24.04 + Nginx 1.24.0 托管
- Git 保留分阶段提交历史，当前共 13 次提交

## 技术栈

- Astro 7
- 原生 CSS + 少量原生 JavaScript
- Markdown + gray-matter + marked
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
/projects/edu-system/     教务管理系统详情
/projects/ai-video/       AI 视频作品详情
/wiki/                    恐鬼症中文 Wiki 首页
/wiki/ghosts/             鬼魂图鉴
/wiki/ghosts/<slug>/      鬼魂详情
/wiki/items/              道具图鉴
/wiki/items/<slug>/       道具详情
```

## 个人主页信息

- 姓名：谭程
- 学校：四川传媒学院
- 邮箱：417924208@qq.com
- GitHub：<https://github.com/Pluto-0214>
- 所在地：不在页面展示

## Wiki 内容维护

Wiki 内容使用 Markdown 保存在：

```text
src/content/ghosts/*.md
src/content/items/*.md
```

目前包含 15 只鬼魂和 7 个道具。详细字段和新增条目方法见 [Wiki 内容模型](docs/wiki-content-model.md)，资料来源见 [资料来源与版权说明](docs/wiki-sources.md)。

## 部署

服务器信息、发布步骤、备份与回滚方法见 [部署说明](docs/deploy.md)。

当前部署流程：

1. 本地执行 `npm run build`
2. 将 `dist/` 打包为 zip
3. 通过 SSH/SFTP 上传到服务器
4. 备份 `/var/www/portfolio`
5. 解压到 staging 目录并校验
6. 替换站点目录、修正权限、执行 `nginx -t` 和 `systemctl reload nginx`
7. 用 `curl` 和浏览器验证

## 文档

- [项目方案](docs/00-plan.md)
- [开发日志](docs/dev-log.md)
- [部署说明](docs/deploy.md)
- [Wiki 内容模型](docs/wiki-content-model.md)
- [资料来源与版权说明](docs/wiki-sources.md)

## 下一步

1. 补充教务管理系统和 AI 视频的更多展示内容
2. 继续完善个人主页项目介绍
3. 核对 Wiki 后续版本的数据
4. 配置域名、ICP 备案和 HTTPS
5. 把部署流程做成自动化脚本
