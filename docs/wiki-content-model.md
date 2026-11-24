# Wiki 内容模型

## 鬼魂

路径：`src/content/ghosts/<slug>.md`

```yaml
---
gameBuild: "25811160"
contentUpdated: "2026-10-09"
lastVerified: "2026-11-24"
order: 6
slug: deogen
title: 雾影
englishName: Deogen
evidence:
  - spirit-box
  - writing
  - dots
status: complete
summary: 能感知所有玩家位置，远距离极快，靠近时反而非常慢。
sources:
  - 用户提供的鬼魂总结图
  - BWIKI 鬼魂图鉴
---
```

正文使用 Markdown，建议固定为：

```markdown
## 特征

## 弱点与应对

## 识别方法

## 备注
```

`status` 取值：

- `complete`：资料较完整
- `draft`：资料整理中
- 其他：按需扩展

## 道具

路径：`src/content/items/<slug>.md`

```yaml
---
gameBuild: "25811160"
contentUpdated: "2026-10-09"
lastVerified: "2026-11-24"
order: 1
slug: incense
title: 熏香
englishName: Incense
category: 防御
price: 4 个 / $15
status: review
summary: 猎杀时致盲鬼魂，并在短时间内阻止猎杀。
tiers:
  - level: 一级
    unlock: 9 级
    detail: 范围 3 米，燃烧 5 秒，致盲 5 秒
sources:
  - 用户提供的道具参考图 16
---
```

## 证据 ID

| ID | 中文 |
|---|---|
| `emf5` | EMF 5 级 |
| `spirit-box` | 通灵盒 |
| `writing` | 鬼魂笔迹 |
| `dots` | 点阵投影 |
| `uv` | 紫外线 |
| `freezing` | 刺骨寒温 |
| `orbs` | 灵球 |

证据 ID 在 `src/data/evidence.js` 中维护，新增证据时需要同时补充标签和颜色。

## 新增条目

1. 复制一个已有 Markdown 文件
2. 修改文件名和 `slug`
3. 修改 `order` 控制排序
4. 填写 frontmatter 和正文
5. 运行 `npm run build` 确认页面生成
