# 海斗焚决图鉴规范

本文是仓库的完整维护规范。Agent 摘要见 `AGENTS.md`。

## 1. 基线与兼容

当前 `main` 基线：

- 127 组视频
- 468 张思路卡
- 全部 `assets/` 原片截图、封面与配图

硬性要求：

- 不得删除或改写旧卡核心文本与 ID。
- 不得编造原片未提及的数值、机制、出装或天敌。
- `#idea-<id>` 必须继续打开对应思路详情。
- 收藏键固定为 `talon-saved-v1`，值为字符串 ID 数组。
- 旧收藏可能是任意单卡 ID，例如 `mechanism`、`bv1qjuyzegj-hexes`。
- 新收藏可以是套路键 `combo:<bvid>`，也可以是视频 `bvid`。
- 收藏视图必须同时识别上述三类 ID，并支持增删与切换。
- 保留 `.nojekyll`，继续以静态文件发布。

## 2. 数据结构

### 2.1 `data.js`

`window.IDEAS` 为思路卡数组。每张卡至少包含：

- `id`：稳定唯一，旧 ID 永不改名
- `bvid`：主来源视频
- `category`：`机制` / `海克斯` / `出装` / `操作`
- `title` / `summary` / `tags`
- `time` / `timeLabel` / `image` / `fullImage`
- `sections` / `references`

同一视频不一定刚好 4 张卡，但主视图仍按 `bvid` 合成 1 张套路卡。展开区按原卡实际分类展示，缺类不补造。

### 2.2 `catalog.json` 与 `catalog.js`

两份目录必须内容一致。`catalog.js` 仅为：

```js
window.VIDEOS = [ ...与 catalog.json 相同的数组... ];
```

视频条目保留既有字段：`bvid`、`title`、`hero`、`aliases`、`url`、`thumbnail`、`published`、`ideaCount` 等。

### 2.3 合卡速查字段 `quick`

视频条目可增加可选对象：

```json
"quick": {
  "hexes": ["海克斯A", "海克斯B"],
  "build": ["装备1", "装备2", "装备3"],
  "corePlay": "一句话核心操作。",
  "pitfalls": "一句话避坑、天敌，或原片适用条件。"
}
```

规则：

- `hexes`、`build` 为字符串数组；`corePlay`、`pitfalls` 为字符串。
- 内容只能提炼自该视频已入库的思路卡原文或原片明确表述。
- 若原片没有明确避坑 / 天敌，`pitfalls` 写原片适用条件或注意点。
- 后续所有新增套路必须填写 `quick`。
- 历史视频可以没有 `quick`。前端优先用 `quick`，否则从同 `bvid` 思路卡自动提炼。
- 修改 `quick` 时同步 `catalog.json` 与 `catalog.js`。

当前已手写 `quick` 的 6 条新视频：

- `BV1QJUYzEEgJ`
- `BV1V8UXzVE5A`
- `BV1okSjzHEfW`
- `BV1GbSszPE77`
- `BV1AoUoz3E27`
- `BV1gSmRz5Er3`

## 3. 主视图合卡

- 思路图鉴主列表渲染 127 张套路卡，而不是 468 张拆卡。
- 侧栏「思路图鉴」计数仍显示思路卡总数 468，保证旧校验与资料规模可读。
- 每张套路卡首屏展示海克斯、出装顺序、核心操作、避坑 / 注意。
- 详情、原片截图、点击放大、带时间戳的原片跳转放在默认折叠的 `<details>` 中。
- 分类筛选作用于套路卡：只要该视频含对应分类拆解即保留。

## 4. `hero-aliases.js`

- 必须覆盖全部 173 位英雄。
- 每位英雄维护国服名、称号、常见别称、英文名。
- 必须维护拼音与拼音首字母，至少保证这些检索可用：
  - `ps` 潘森
  - `mw` 蛮王
  - `fn` 风女
  - `js` 剑圣
  - `jm` 巨魔
  - `ey` 鳄鱼
  - `me` 梅尔
  - `slfn` 萨勒芬妮
  - `ez` 伊泽瑞尔
  - `dt` 大头
  - `hz` 猴子
  - `ks` 卡莎
  - `lk` 洛克
  - `lks` 拉克丝
- 拼音首字母与现有中英文名、别称、海克斯、装备、作者、BV 号检索兼容。
- 新增英雄时同步补 `aliases`、`detect`、拼音和拼音首字母。
- 过短的单字名使用全拼，避免单字母误伤。

## 5. 检索与英雄秒选

- 首屏默认不展示宣传 Hero 大图；顶栏「简介」可再展开。
- 首屏提供搜索框、英雄秒选格和首批套路卡。
- 英雄秒选包含：最近搜过 / 最近查看（`localStorage` 键 `talon-recent-heroes-v1`）、按套路数排序的热门英雄、按首字母 / 全部英雄定位。
- 原「全部视频」面板和平台筛选可折叠保留。

### 5.1 「通用思路」分类

- 跨英雄的纯基石 / 海克斯 / 装备通用基础思路，视频与思路卡的 `hero` 统一填写 `"通用思路"`。
- 适用英雄、海克斯、装备及别名写入 `tags` 与 `aliases`。检索需能命中 `通用`、`通用思路`、`基石`、`tysl`，以及对应海克斯名、装备名和适用英雄名。
- 英雄筛选下拉框 `#hero-filter` 在「全部英雄」正下方提供独立选项，`value` 为 `通用思路`。选中后只展示 `hero === "通用思路"` 的套路。
- 首屏英雄秒选在「全部」旁提供高亮胶囊按钮「通用思路」，数量为当前 `hero === "通用思路"` 的套路组数。
- `"通用思路"` 与 `"综合"` 一样，不进入热门、最近和 A–Z 英雄列表。其余具体英雄选项保持原样。

## 6. PWA 与缓存版本

- `manifest.webmanifest`：`name` / `short_name` 为「海斗焚决」，`display` 为 `standalone`，`start_url` 与 `scope` 为 `./`，主题色与背景色匹配站点深色风格。
- 图标放在 `assets/icons/`，`index.html` 引用 manifest、`apple-touch-icon`、`theme-color`、`apple-mobile-web-app-capable`。
- `app.js` 注册 `sw.js`。
- 核心静态资源 network-first + cache fallback：`./`、`index.html`、`style.css`、`app.js`、`data.js`、`catalog.js`、`hero-aliases.js`、`manifest.webmanifest`。
- 图片 cache-first。
- `activate` 时清理旧缓存。
- 缓存版本名与页面查询参数同步递增：
  - 页面：`?v=YYYYMMDD-N`
  - Service Worker：`haidou-playbook-YYYYMMDD-N`
- 当前版本：`20261231-2`，缓存名 `haidou-playbook-20261231-2`。
- 每次改 `index.html` / `style.css` / `app.js` / `data.js` / `catalog.js` / `hero-aliases.js` / `sw.js` 时，同步升高 `N`，并改 `sw.js` 的 `CACHE`。

## 7. 性能

- 启动时建立按 `bvid`、按英雄的 `Map` 索引。
- 检索文本做记忆化，避免重复全表拼接。
- 主列表首屏先渲染 24 张套路卡，再用 `IntersectionObserver` 续载，并保留「加载更多」按钮。
- 卡片配图、缩略图、详情图使用 `loading="lazy"` 和 `decoding="async"`。

## 8. 移动端

- `≤ 768px` 显示固定底部栏：搜索、选英雄、收藏、回顶。
- 底栏使用 `env(safe-area-inset-bottom)`，页面底部留白，避免挡住卡片。
- 收藏按钮显示数量徽标。

## 9. 提交前验收清单

- [ ] 旧思路卡 ID 与核心文本未改（本次合入前基线为 428 张）
- [ ] 既有视频与全部 `assets/` 图片仍在（本次合入前基线为 117 组）
- [ ] 「通用思路」可在英雄筛选与秒选面板独立选出，且不混入 A–Z 英雄列表
- [ ] `catalog.json` 与 `catalog.js` 同步
- [ ] 新增或改动的 `quick` 只来自原片 / 原卡
- [ ] `#idea-<id>` 仍可打开旧卡
- [ ] `talon-saved-v1` 仍能读写旧单卡 ID 与新套路键
- [ ] `.nojekyll` 仍在
- [ ] `index.html` 资源版本号已更新
- [ ] `sw.js` 缓存名与版本号一致
- [ ] `python3 /cursor/stores/bot/talon-playbook-handoff/校验图鉴.py <仓库根目录>` 通过
- [ ] `node --check data.js catalog.js app.js hero-aliases.js sw.js` 通过
- [ ] 桌面端与手机端首屏可见搜索、英雄秒选和套路卡
- [ ] `ps` / `mw` / `fn` / `js` / `jm` / `ey` / `me` 能命中对应英雄
- [ ] 在独立分支提交并开 PR，不直接推 `main`

## 10. 上线后验收清单

- [ ] GitHub Pages 打开后首屏无大图遮挡
- [ ] 展开套路卡可见原拆解与截图
- [ ] 手机底栏四键可用且不挡内容
- [ ] `manifest.webmanifest` 与 `sw.js` 可加载，控制台无报错
- [ ] 旧分享链接 `#idea-<id>` 仍可用
- [ ] 旧浏览器收藏仍能在「我的收藏」看到
