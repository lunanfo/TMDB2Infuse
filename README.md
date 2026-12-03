# TMDB2Infuse

<p align="center">
  <img src="extension/icons/infuse.png" alt="TMDB2Infuse Logo" width="76" height="76" />
</p>

<p align="center">
  <strong>无缝连接 The Movie Database (TMDB) 与 Infuse，在网页端一键直达本地/云端播放。</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Manifest-V3-blue?style=flat-square" alt="Manifest V3" />
  <a href="https://github.com/lunanfo/TMDB2Infuse/raw/master/userscript/TMDB2Infuse.user.js">
    <img src="https://img.shields.io/badge/Install-Tampermonkey-red?style=flat-square&logo=tampermonkey" alt="Install Tampermonkey" />
  </a>
  <img src="https://img.shields.io/badge/Theme-Light%20%26%20Dark-032541?style=flat-square" alt="Light & Dark Theme" />
  <img src="https://img.shields.io/badge/Infuse-Deep%20Link-ff5500?style=flat-square" alt="Infuse Deep Link" />
</p>

---

**TMDB2Infuse** 是一款专为电影迷和 Infuse 用户设计的轻量级浏览器扩展与 Tampermonkey 油猴脚本。它能够在 **The Movie Database (TMDB)** 的各个页面中注入极简的透明 Infuse 图标入口，原生适配 TMDB **亮色 / 暗色双主题**，让你一键从网页跳转到本地或远程的 Infuse 媒体库。

---

## 📸 界面预览 (Screenshots)

采用**去白底纯净透明图标**设计，不遮挡海报画面，悬停时呈现自适应底板与品牌橙色微光，完美融入 TMDB 原生亮色与暗色主题。

### 首页 (Home)

| 🌙 暗色模式 (Dark) | ☀️ 亮色模式 (Light) |
| :---: | :---: |
| ![Home Dark](./assets/preview_home_dark.jpg) | ![Home Light](./assets/preview_home_light.jpg) |

### 列表页 (Discover / Grid)

| 🌙 暗色模式 (Dark) | ☀️ 亮色模式 (Light) |
| :---: | :---: |
| ![Grid Dark](./assets/preview_grid_dark.jpg) | ![Grid Light](./assets/preview_grid_light.jpg) |

### 搜索结果 (Search)

| 🌙 暗色模式 (Dark) | ☀️ 亮色模式 (Light) |
| :---: | :---: |
| ![Search Dark](./assets/preview_search_dark.png) | ![Search Light](./assets/preview_search_light.png) |

### 人物页 (Person)

| 🌙 暗色模式 (Dark) | ☀️ 亮色模式 (Light) |
| :---: | :---: |
| ![Person Dark](./assets/preview_person_dark.jpg) | ![Person Light](./assets/preview_person_light.jpg) |

---

## 🚀 Chrome 安装步骤

1. **下载源码**：确保本项目的文件夹（`TMDB2Infuse`）已保存在你的电脑上。
2. **打开扩展管理**：在 Chrome 浏览器地址栏输入 `chrome://extensions/` 并回车。
3. **开启开发者模式**：点击页面右上角的 **“开发者模式”** 开关。
4. **加载扩展**：点击左上角的 **“加载已解压的扩展程序”**。
5. **选择目录**：在弹出的窗口中选择本项目下的 **`extension`** 文件夹。
6. **完成**：看到 **TMDB to Infuse** 图标出现在列表中即表示安装成功！

---

## 🐒 篡改猴 (Userscript) 安装

### 方式一：一键安装（推荐）
1. 确保你的浏览器已安装 [Tampermonkey](https://www.tampermonkey.net/) 或 Violentmonkey 扩展。
2. 点击下方按钮（徽章）：

   [![Install](https://img.shields.io/badge/Install-Tampermonkey-red?style=flat-square&logo=tampermonkey)](https://github.com/lunanfo/TMDB2Infuse/raw/master/userscript/TMDB2Infuse.user.js)

3. 在弹出的页面点击“安装”或“更新”。

### 方式二：手动安装
1. 打开 Tampermonkey 控制面板，选择“添加新脚本”。
2. 将本仓库中的 [`userscript/TMDB2Infuse.user.js`](./userscript/TMDB2Infuse.user.js) 内容复制并粘贴。
3. 保存即可生效。

---

## 📖 使用说明

1. 访问 [themoviedb.org](https://www.themoviedb.org/)。
2. 在首页、列表页、搜索结果、详情页、人物页以及季度/单集列表中，找到纯净的橙色 **Infuse 图标**（鼠标悬停可查看具体跳转提示，如电影、第 X 季、S01E02）。
3. 点击图标，即可直接调起 Infuse 客户端播放对应内容。

---

## 🛠️ 功能说明

### 1. 全场景无打扰图标注入
- **详情页操作栏**：在电影/剧集头部操作栏对齐原生 `46×46` 圆形按钮规格，无缝融入收藏、待看等图标列。
- **播放平台区**：在“在哪里观看（Where to Watch）”中以 `44×44` 圆角图标展示，与原生流媒体图标保持统一。
- **首页与列表页**：在“趋势”、“热门”、“发现”等海报卡片的日期下方注入极简纯图标，绝不遮挡海报。
- **搜索结果与推荐区**：在每个搜索条目与详情页推荐卡片下方注入紧凑纯图标。
- **人物页全覆盖**：在“知名作品”中精准对齐每部剧名首字左边缘；在下方“表演 / 制作”等参演列表中于剧名后行内注入紧凑图标。
- **季度与单集**：在季度列表与单集列表中，每季与每集标题后均附带直达对应季/集的快捷图标。

### 2. 右键菜单支持
在 TMDB 的网页上，也可以通过右键菜单快速操作：
- **点击链接/海报**：右键点击任何指向电影或剧集的链接/海报，选择 **“Open in Infuse”**。
- **在当前页面**：在电影/剧集详情页空白处点击右键，同样支持一键在 Infuse 中打开。

---

## 🔗 深层链接逻辑

扩展会智能解析 TMDB 的 ID，并转换为以下 Infuse 协议：
- **电影**：`infuse://movie/{tmdb_id}`
- **剧集**：`infuse://series/{tmdb_id}`
- **季度**：`infuse://series/{tmdb_id}-{season_number}`
- **单集**：`infuse://series/{tmdb_id}-{season_number}-{episode_number}`

---

## ✨ 设计特色

- **亮暗双色自适应**：基于 TMDB 原生 `data-theme="dark"` 与 CSS `light-dark()` 变量，自动跟随系统与页面主题切换悬停底板与光晕效果。
- **纯净透明图标**：去除原始图标的白色方块底板（`infuse-mark.png`），平时透明无框极简呈现，绝不污染海报。
- **响应式动态同步**：内置 `MutationObserver`，完整支持 TMDB 滚动加载、筛选切换与动态推荐加载。

> [!IMPORTANT]
> **前提条件**：您的设备上必须已安装 [**Infuse**](https://apps.apple.com/us/app/infuse/id1136220934) 客户端，深层链接才能生效。

---

## 📂 文件结构

- `extension/`: Chrome 浏览器扩展目录（Manifest V3）。
  - `manifest.json`: 扩展配置文件。
  - `content.js`: 页面 UI 注入与深层链接解析核心。
  - `background.js`: 右键菜单与后台处理。
  - `styles.css`: 亮暗自适应纯图标样式定义。
  - `icons/`: 扩展图标（`infuse.png`）与页面内透明品牌标志（`infuse-mark.png`）。
- `userscript/`: 篡改猴脚本目录。
  - `TMDB2Infuse.user.js`: 单文件版全功能油猴脚本（内联透明品牌标志）。
- `assets/`: README 亮/暗双主题效果预览截图。
