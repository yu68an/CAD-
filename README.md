# CAD 初学者操作技巧 · 发布包

一个纯静态小站：**1 篇文章 + 首页目录**，没有数据库、不用装软件。
推到 GitHub 开 Pages，就是一个公开网址，浏览器、网页版大模型、智能体都能直接读。

站点地址（按你的账号填好）：`https://yu68an.github.io/CAD-/`
文章地址：`https://yu68an.github.io/CAD-/01-cad-chuxuezhe.html`

---

## 一、要上传哪些文件

**只传根目录这 10 个**：

```
index.html                    ← 首页目录
01-cad-chuxuezhe.html         ← 文章正文
style.css                     ← 样式
article.js                    ← 自动生成本篇目录
template-article.html         ← 下一篇的模板
llms.txt                      ← 给智能体的站点总目录
sitemap.xml                   ← 给爬虫的页面清单
robots.txt                    ← 允许抓取
README.md                     ← 本说明
.nojekyll                     ← 让 Pages 跳过 Jekyll（可选，但有更好）
```

**不要传**：`内部文件-不要上传/`（里面有中间文件、转换脚本，只在本机用）、
`CAD初学者操作技巧.doc`（Word 原件，留着做备份就行，传上去也没用）。

---

## 二、上线（仓库已存在时，约 5 分钟）

1. 打开仓库 `github.com/yu68an/CAD-`
2. **Add file** → **Upload files** → 全选上面 10 个文件拖进去 → **Commit changes**
   （同名文件会被覆盖，这是对的）
3. `.nojekyll` Windows 默认不显示，单独建：**Add file** → **Create new file** → 文件名填 `.nojekyll` → 内容留空 → Commit
4. **Settings** → 左侧 **Pages** → Source 选 *Deploy from a branch* →
   Branch 选 `main`、文件夹 `/ (root)` → **Save**
5. 等 1～2 分钟，打开 `https://yu68an.github.io/CAD-/`

> 建议先把仓库里那个 `CAD操作技巧_初学者实用技巧大全.doc` 删掉（点文件名 → 垃圾桶），
> 它是二进制文件，Pages 打开只会"下载"，模型读不到里面的字。

### 验收清单

- 首页能看到「CAD 初学者操作技巧」标题、搜索框、1 篇文章
- 点进文章：正文上方出现「本篇目录」，能点小节跳转
- 文章里有 8 个章节、命令清单（`Line` 直线 之类）
- 手机上打开也正常

---

## 三、加第 2 篇文章

1. 复制 `template-article.html` → 改名 `02-xxx.html`（只用小写字母、数字、短横线）
2. 改四处：`<title>`、`<h1>`、日期（两处）、正文；小节用 `<h2 id="英文id">`
3. **三处登记**：
   - `index.html`：复制一行 `<li data-key="关键词">…</li>`，把「当前显示 N 篇」的 N 加 1
   - `llms.txt`：在「## 文章」下加一行 `- [标题](https://yu68an.github.io/CAD-/02-xxx.html): 一句话摘要`
   - `sitemap.xml`：复制一个 `<url>` 块，改 `loc` 和 `lastmod`
4. 重新上传改过的文件

---

## 四、写给 AI 读的四条硬规则

1. **正文必须是文字**。截图、扫描件里的字，模型只能看到"这里有一张图"。
2. **表格用 `<table>`**，外面套 `<div class="table-wrap">`（手机可横滑）。
3. **图片必须配 `alt` + `figcaption`**，并在正文用文字复述关键信息。
4. **层级规矩**：一篇一个 `<h1>`，小节 `<h2>`，细分 `<h3>`；别用加粗字冒充标题。

---

## 五、常见问题

| 现象 | 处理 |
|---|---|
| 404 | 文件名大小写不一致；或 Pages 没开、没生效（等 1～2 分钟） |
| 样式全丢 | `style.css` 没在根目录，或文章里不是 `href="style.css"` |
| 点开是下载文件 | 你打开的是 `.doc` 或其它二进制文件，不是 `.html` 页面 |
| 改了没变 | 等 1～2 分钟；或 <kbd>Ctrl</kbd>+<kbd>F5</kbd> 强刷 |
| 模型打不开 | 仓库是不是 Private；链接是 `github.io` 而不是 `github.com` |
| 搜索搜不到某词 | 关键词要写进首页那行 `<li data-key="…">` 里 |

---

## 六、这个文件夹里还有什么

| 路径 | 内容 |
|---|---|
| `CAD初学者操作技巧.doc` | 文章原稿（Word 97 格式，73 KB），只作备份 |
| `内部文件-不要上传/cad-tips.docx` | 原稿转出的 docx，便于程序读取 |
| `内部文件-不要上传/cad-lines.txt` | 逐行文本（238 行），转换脚本的输入 |
| `内部文件-不要上传/build_article.py` | 生成 `01-cad-chuxuezhe.html` 的脚本，改章节映射后重跑即可 |
