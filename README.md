# 个人主页 + 恐鬼症中文 Wiki

这是“个人介绍网站 + 游戏 Wiki”的第一版实现。

当前版本只用于本地查看，**尚未部署服务器**。页面位于 `http://127.0.0.1:4321/`（由本地 Astro 开发服务器提供）。项目已初始化 Git 仓库，分支为 `main`。

## 技术栈

- Astro 7
- Markdown + gray-matter + marked
- 原生 CSS + 少量原生 JavaScript
- 个人主页标题字体：ZCOOL KuaiLe（SIL OFL 1.1，自托管于 `public/fonts/`）
- 无后端、无数据库、无登录
- 构建产物为静态 `dist/`，后续由 Nginx 托管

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
```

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

姓名 `TC` 和邮箱 `417924208@qq.com` 已写入页面。以下内容仍待替换：

- `XX大学`
- `github.com/yourname`
- `中国 · 某城市`
- 示例项目和证书目标

## 下一步

1. 核对 2026-11-24 新版本的数据
2. 补齐 11 只鬼魂的资料
3. 用自己截的图替换占位图
4. 按阶段继续提交 Git，补充部署记录
5. 部署腾讯云轻量 + Nginx
6. 域名、ICP、HTTPS
