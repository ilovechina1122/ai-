# 部署指南 - 赛博朋克博客网站

## 部署选项

### 1. GitHub Pages（推荐）

#### 步骤：
1. **创建 GitHub 仓库**
   - 登录 GitHub
   - 点击 "New repository"
   - 命名为 `cyber-knowledge-blog`
   - 设为 Public（免费账户）
   - 不要勾选 "Add a README file"

2. **推送代码到 GitHub**
   ```bash
   git remote add origin https://github.com/你的用户名/cyber-knowledge-blog.git
   git branch -M main
   git push -u origin main
   ```

3. **启用 GitHub Pages**
   - 进入仓库的 "Settings" 选项卡
   - 找到 "Pages" 部分
   - 在 "Source" 下选择 "Deploy from a branch"
   - 选择 "main" 分支
   - 点击 "Save"
   - 几分钟后，你的网站将在 `https://你的用户名.github.io/cyber-knowledge-blog` 上线

### 2. Netlify

#### 步骤：
1. **拖拽部署**
   - 访问 netlify.com
   - 点击 "Drag and drop your site folder here"
   - 将整个项目文件夹拖拽到指定区域
   - 自动部署完成

2. **GitHub 集成部署**
   - 连接 GitHub 账户
   - 选择 `cyber-knowledge-blog` 仓库
   - 构建设置保持默认（Static HTML site）
   - 点击 "Deploy site"

### 3. Vercel

#### 步骤：
1. **导入项目**
   - 访 vercel.com
   - 点击 "Import Project"
   - 选择 `cyber-knowledge-blog` GitHub 仓库
   - 配置保持默认
   - 点击 "Deploy"

### 4. 本地服务器测试

如果你想在本地预览网站：

#### 使用 Python 3
```bash
cd /path/to/vsprj
python -m http.server 8000
```
访问 http://localhost:8000

#### 使用 Node.js（需要先安装）
```bash
# 安装 serve
npm install -g serve

# 运行
serve
```

## 自定义配置

### 修改个人信息
1. 编辑 `index.html` - 修改关于部分、项目展示等
2. 编辑 `article.html` - 修改作者信息
3. 修改 `styles/index.css` 中的颜色变量来自定义配色

### 添加新文章
1. 复制 `article.html` 文件，重命名为新文章名（如 `cyberpunk-design-principles.html`）
2. 修改文章内容
3. 在 `index.html` 的博客预览部分添加新文章链接

### 修改字体
在 HTML 文件的 `<head>` 部分修改 Google Fonts 链接：
```html
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Noto+Sans+SC:wght@300;400;700&display=swap" rel="stylesheet">
```

### 添加自定义样式
编辑 `styles/` 目录下的 CSS 文件，可以：
- 修改颜色主题
- 调整动画效果
- 添加新的组件样式

## 性能优化建议

1. **图片优化**
   - 压缩所有图片
   - 使用 WebP 格式（如果需要添加图片）
   - 使用适当的尺寸

2. **CSS 优化**
   - 删除未使用的样式
   - 合并相似的样式规则
   - 使用 CSS 变量便于管理

3. **JavaScript 优化**
   - 目前使用原生 JS，已经非常轻量
   - 可以进一步优化动画性能

4. **SEO 优化**
   - 每个页面都有独特的 title 和 meta description
   - 使用语义化 HTML 标签
   - 添加结构化数据（可选）

## 故障排除

### 常见问题

1. **字体不显示**
   - 检查网络连接
   - 确保 Google Fonts 链接正确

2. **动画卡顿**
   - 检查 JavaScript 控制台是否有错误
   - 减少同时运行的动画数量

3. **移动端显示问题**
   - 检查 viewport meta 标签
   - 测试不同屏幕尺寸

4. **链接失效**
   - 确保所有相对路径正确
   - 检查文件名大小写（区分大小写的系统）

### 调试方法

1. **浏览器开发者工具**
   - 使用 F12 打开开发者工具
   - 检查控制台错误
   - 使用响应式设计模式测试不同设备

2. **性能分析**
   - 使用 Chrome DevTools 的 Performance 标签
   - 使用 Lighthouse 进行性能审计

## 维护指南

### 更新内容
1. 定期添加新文章
2. 更新项目展示部分
3. 修复发现的 bug

### 版本控制
- 使用 Git 跟踪所有更改
- 为重要更新创建分支
- 写清晰的提交信息

### 备份
- 定期将代码备份到 GitHub
- 考虑使用 Git 自动备份服务

## 扩展功能（可选）

如果需要添加后端功能：

1. **评论系统**
   - 使用 Disqus、GitTalk 或自己实现
   - 需要后端 API

2. **搜索功能**
   - Lunr.js 或 Fuse.js 实现前端搜索
   - 或使用 Algolia 等搜索服务

3. **分析统计**
   - Google Analytics
   - Plausible（隐私友好型）

4. **邮件订阅**
   - Mailchimp 或类似服务
   - 需要后端集成