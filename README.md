# Yuhang Chen 个人主页

使用 Next.js + Markdown，构建为静态站点并发布到 GitHub Pages。

## 本地预览

需要 Node.js 22 和 npm。在项目目录执行：

```sh
npm ci
npm run dev -- --hostname 0.0.0.0
```

打开 http://localhost:3000。如果端口被占用，在命令末尾加 `--port 3001`。
在远程服务器上开发时，可通过 VS Code 的 Ports 面板转发对应端口。

## 以后如何更新

| 文件 | 修改内容 |
| --- | --- |
| `content/home.md` | 简介、联系方式、简历提示（`cvNote` / `cvNoteZh`）、PhD 申请意向和研究兴趣 |
| `content/news.md` | 新闻，最新消息放最前面 |
| `content/projects.md` | 开源项目。每个项目用 `## 项目名` 开头，依次填写简介、配图、图片说明、项目主页和 GitHub 地址。配图放在 `public/projects/` |
| `content/publications.md` | 论文、在投稿件和技术报告的作者、状态、配图和链接 |
| `content/experience.md` | 研究经历、教育经历和荣誉 |
| `public/cv/Resume_Yuhang_Chen.pdf` | 当前英文简历，更新时替换同名文件即可。同目录的 `main.tex` 是旧版简历源文件 |
| `public/cursors/` | 猫猫指针及悬停在链接上时的表情 |
| `public/fonts/` | 首页《山月记》引文用的日文字体子集，只包含这句话里的字 |

中文简历已停止更新，首页 CV 按钮下方会提示访客以英文简历为准；
历史 PDF `public/cv/cv-zh.pdf` 仍保留在仓库里。
`public/` 下的资源使用网站根路径，例如
`public/cv/Resume_Yuhang_Chen.pdf` 的链接是 `/cv/Resume_Yuhang_Chen.pdf`。
GitHub Pages 区分大小写，文件名要和链接完全一致。

论文和技术报告的配图放在 `public/publications/`，在条目中填写
`image: /publications/文件名` 和 `imageFit: contain` 即可显示完整图片。
没有配图时，可以用 `imageLabel: XXX` 显示文字封面。

## 首页的《山月记》主题

首页顶部把 `content/home.md` 里的 `note`（引文 + 出处）竖排在名字旁边，并在页脚再横排一次；
`noteEmphasis` 中的字（珠、瓦）会用朱色突出，`noteTranslation` / `noteSourceEn` 是英文译文和出处。
竖排按「、」自动分列，背景的书法纹理、月亮、远山和大字「珠」「瓦」都在 `src/components/sangetsuki.tsx`。

`public/fonts/` 里的字体（Shippori Mincho B1 ExtraBold、Yuji Boku，均为 OFL 授权）只包含这句话用到的字，
所以**修改引文后要重新生成子集**，否则新字会回退到系统字体：

```sh
TEXT="<新的引文和出处>珠瓦山月"
python3 -m fontTools.subset ShipporiMinchoB1-ExtraBold.ttf --text="$TEXT" --layout-features='*' --flavor=woff2 --output-file=public/fonts/sangetsu-mincho-800.woff2
python3 -m fontTools.subset YujiBoku-Regular.ttf --text="$TEXT" --layout-features='*' --flavor=woff2 --output-file=public/fonts/sangetsu-brush.woff2
```

原始字体可从 https://github.com/google/fonts 的 `ofl/shipporiminchob1/` 和 `ofl/yujiboku/` 下载。

## 博客

博客位于 `/blog/`。首页 PhD 提示下方的卡片指向 `blogPosts` 中最新的一篇，
卡片上方的说明文字写在 `src/app/page.tsx` 里，换主题时记得一起改。
每篇文章都同时包含英文和中文。读者可以用页面上的
EN / 中文 按钮切换语言，也可以直接访问 `?lang=zh`。选择会保存在浏览器里。

新增一篇文章：

1. 在 `src/data/blog.ts` 的 `blogPosts` 最前面添加元数据，包括 slug、日期、
   中英文标题和摘要、标签与阅读时间。
2. 新建 `src/posts/<slug>.tsx` 写正文，并在 `src/posts/index.ts` 中注册。
3. 文中图片放到 `public/blog/<slug>/`，引用路径写成 `/blog/<slug>/xxx.png`。
   图片宽度建议压缩到 1800px 以内。

正文中，行内双语文字用 `<T en="..." zh="..." />`，整块双语内容用
`<Bi en={...} zh={...} />`，二者都定义在 `src/components/bilingual.tsx`。
可以参考 `src/posts/vla-aspace.tsx` 的写法。

`next.config.ts` 开启了 `trailingSlash: true`，页面会导出为
`out/blog/index.html`、`out/blog/<slug>/index.html`，站内链接也写成
`/blog/` 这种带斜杠的形式。

## 发布到 GitHub Pages

首次使用这套发布流程时，在 GitHub 仓库的 **Settings > Pages > Build and
deployment > Source** 中选择 **GitHub Actions**。

```sh
npm run lint
npm run build
git add content src public scripts .github README.md next.config.ts package.json package-lock.json next-env.d.ts .gitignore
git commit -m "Update academic homepage"
git push origin master
```

推送后，**Deploy GitHub Pages** 工作流会构建并发布整个 `out/`，包括简历、
照片、猫猫指针和 BibTeX。也可以在仓库的 Actions 页面手动运行该工作流。
发布成功后的地址是 https://yuhangchen1.github.io/。

根目录的 `index.html`、`_next/` 等是历史手动导出的旧页面，不要编辑这些文件，
也不要继续使用仓库根目录作为发布源。新工作流从 `src/`、`content/` 和
`public/` 构建，完整的新网站在 `out/` 中。旧的根目录发布方式曾导致
`/avatar-main.jpg` 和 `/cv/…` 等资源找不到。

构建后的脚本仅压缩 `out/japan/` 的照片，`public/japan/` 中的原图保持不变。
项目采用 `output: "export"`，生产环境直接托管 `out/`，不使用 `next start`。

本地检查构建产物可执行 `python -m http.server 4173 --directory out`，然后访问
http://localhost:4173。
