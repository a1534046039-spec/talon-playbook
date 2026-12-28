# 海斗焚决 · Agent 强制规则

本文件供所有 Coding Agent / 协作 Agent 自动读取。完整细则见根目录 `PLAYBOOK_RULES.md`。

## 不可破坏的兼容底线

- 保留现有全部视频、思路卡与 `assets/` 图片。不得删改旧卡核心文本与 ID，不得编造原片未提及的数值或机制。
- 保留 `#idea-<id>` 锚点跳转。
- 保留 `localStorage` 收藏键 `talon-saved-v1`。旧收藏的任意单卡 ID，以及新收藏的套路键 `combo:<bvid>` / 视频 `bvid`，都必须能展示、切换、增删。
- 保留 `.nojekyll`。提交前必须跑通 `校验图鉴.py`。
- 不要直接推 `main`。在独立分支提交并开 PR。

## 主视图与数据

- 主列表按同一 `bvid` 合并为 1 张局内速查套路卡。当前基线是 117 组视频、428 张思路卡。
- 套路卡首屏必须直接展示：必拿 / 推荐海克斯、出装顺序、1 句核心操作、1 句避坑 / 天敌或原片适用条件。禁止编造。
- 原 4 段拆解（核心机制 / 海克斯选择 / 装备路线 / 实战操作）、原片截图和时间戳链接放在默认折叠区。
- `catalog.json` 与 `catalog.js` 必须同步。视频条目可含可选字段 `quick: { hexes, build, corePlay, pitfalls }`。后续新增套路必填 `quick`。
- 前端优先使用 `quick`；没有 `quick` 的历史视频由 `app.js` 从同 `bvid` 思路卡提炼，不得改写旧卡正文。

## 检索、PWA 与版本号

- `hero-aliases.js` 覆盖全部英雄，并维护中英文名、别称与拼音首字母。新增英雄必须同时补别称和拼音首字母。
- 静态资源缓存版本号使用 `?v=YYYYMMDD-N`。`sw.js` 缓存名必须与该版本同步，当前为 `haidou-playbook-20261228-7` / `?v=20261228-7`。
- 首页日期保持与本次发布一致。本次为「更新于 2026.12.28」。

## 提交前最低验收

1. `python3 /cursor/stores/bot/talon-playbook-handoff/校验图鉴.py <仓库根目录>` 0 报错。
2. `node --check data.js catalog.js app.js hero-aliases.js sw.js` 0 报错。
3. 确认旧卡数量、ID、`#idea-<id>`、`talon-saved-v1`、`.nojekyll` 仍在。
