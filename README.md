# Calculus Coach 网页版部署说明

这是 **Calculus Coach 的网页版（WEB 包）**：纯静态网站，不需要服务器、后端或构建步骤，可以直接部署到 GitHub Pages。英文学生界面，AP Calculus AB + BC 双模式（AB 模式自动隐藏 BC 专属单元），10 个单元、59 个知识点、1,062 道原创练习题（每个知识点 18 道；AB 模式 43 个知识点、774 道），每个知识点带 Learn 讲解、图像、详细例题解说、常见错误提醒、三级提示、错因诊断、引导重试，还有诊断、智能练习、错题复习、进度记录和 20 题 40 分钟限时模拟。表达式为数学课本排版（上下叠放的分数、根号、极限/积分/求和的上下限位置等）。

> ⚠️ 不要传错压缩包：
> - `calculus-coach-web.zip`：**本包**，Calculus Coach 网页版，上传到新仓库 `calculus-coach`
> - `math-coach-k5-web.zip`：数学 K–5 网页版，不要上传到这个仓库
> - `ny-grade8-science-web.zip` / `ny-biology-regents-web.zip`：科学网页版，不要上传到这个仓库
> - `math-coach-k5-wechat-miniprogram.zip`：微信小程序版，不要上传到 GitHub Pages

## 部署到 GitHub Pages

1. 登录 GitHub，点右上角 **＋ → New repository**。
2. Repository name 填：`calculus-coach`
3. 选择 **Public**；README、.gitignore、license 都不要勾选。
4. 点 **Create repository**。
5. 解压 `calculus-coach-web.zip`。解压后直接就是网站文件，根目录能看到 `index.html`（没有多套一层文件夹）。
6. 在仓库页面点 **uploading an existing file**（或 **Add file → Upload files**），把解压出来的**全部文件**拖进去上传。不要上传 zip 本身——上传后仓库根目录要能直接看到 `index.html`。
7. 点 **Commit changes**。
8. 进入 **Settings → Pages**，Source 选 **Deploy from a branch**，Branch 选 **main**，文件夹选 **/(root)**，点 **Save**。**Custom domain 留空**（现在没有域名，不用填）。
9. 等几分钟，打开 https://yuan2021-n.github.io/calculus-coach/ 。能看到 Calculus Coach 首页、显示 59 个知识点 / 1,062 道题（切到 AB 模式是 43 个知识点 / 774 道题），就部署成功了。

如果打开是 404，先等几分钟再刷新；还是 404 的话，检查仓库根目录是不是直接有 `index.html`，把仓库首页截图发给 Muse 检查。

## iPhone / iPad 添加到主屏幕

1. 用 **Safari** 打开 https://yuan2021-n.github.io/calculus-coach/
2. 点**分享按钮**（方框加向上箭头；新版 Safari 里可能在底部网址栏左边的三条横线菜单里，点开后找 Share）。
3. 向下滑选 **Add to Home Screen（添加到主屏幕）**，再点 **Add（添加）**。
4. 桌面上会出现蓝色积分符号图标，名称 Calculus Coach，点开全屏运行，和 App 一样。

## 注意事项

- 学习进度保存在每台设备自己的浏览器里（localStorage），iPhone、iPad、电脑之间不互通；清除浏览器数据会清掉进度。没有账号、云同步、老师后台和支付功能。
- 题目为原创练习题，按 AP Calculus AB/BC 课程框架组织，**未经 College Board 认可或背书**（页面底部也有说明）；内容还在教师抽查中，正式发给学生前请先完成抽查。
- 更新网站时，把改动的文件上传到仓库覆盖同名文件即可，网址不变；如果图标或内容没更新，先删掉主屏幕旧图标再重新添加，或在浏览器里强制刷新。
