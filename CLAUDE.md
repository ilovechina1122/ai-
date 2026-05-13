# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

赛博朋克风格的个人知识博客网站，用于记录和分享技术文章、项目经验和设计思考。

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Styling**: Tailwind CSS-inspired custom CSS with cyberpunk theme
- **Icons**: Font Awesome 6.4.0
- **Typography**: Google Fonts (Orbitron for headings, Noto Sans SC for body)
- **Code Highlighting**: Prism.js

## Project Structure

```
vsprj/
├── index.html              # 主页
├── article.html           # 文章页面模板
├── CLAUDE.md              # 项目说明文档
├── styles/
│   ├── index.css          # 主页样式
│   └── article.css        # 文章页面样式
├── js/
│   ├── main.js            # 主页交互脚本
│   └── article.js         # 文章页面交互脚本
└── posts/                 # 文章目录（可选）
```

## Key Features

- **赛博朋克设计语言**: 霓虹灯光效果、暗黑主题、故障动画
- **响应式布局**: 移动端友好的自适应设计
- **交互动画**: 平滑滚动、悬浮效果、渐入动画
- **代码高亮**: 使用 Prism.js 的语法高亮
- **文章系统**: 支持评论、阅读统计、复制代码功能
- **导航系统**: 固定导航栏、平滑滚动锚点

## Development Guidelines

### Adding New Articles

1. Create a new HTML file based on `article.html` template
2. Place articles in the `posts/` directory
3. Update the blog preview section in `index.html` to include the new article
4. Add the article to the navigation if needed

### Styling Conventions

- Use CSS variables defined in `:root` for consistent theming
- Follow the cyberpunk color scheme:
  - Primary neon: `#00ffff` (cyan)
  - Secondary neon: `#ff00ff` (magenta)
  - Accent neon: `#ffff00` (yellow)
  - Dark background: `#0a0a0a`
- Use Orbitron font for headings and Noto Sans SC for body text
- Apply glass morphism effects with `backdrop-filter: blur(10px)`

### JavaScript Patterns

- Use ES6+ features with proper fallbacks
- Implement Intersection Observer for performance animations
- Debounce scroll events for better performance
- Add keyboard shortcuts for accessibility
- Include error handling for all user interactions

### Performance Considerations

- Minimize DOM manipulation
- Use CSS animations over JavaScript where possible
- Implement lazy loading for images
- Optimize bundle size (currently vanilla JS, no frameworks)
- Ensure smooth 60fps animations

### Browser Support

- Modern browsers with CSS Grid and Flexbox support
- ES6+ JavaScript features
- CSS backdrop-filter (requires modern browser)

### Deployment

The site is designed to be static and can be deployed to:
- GitHub Pages
- Netlify
- Vercel
- Any static hosting service

Simply upload the entire project directory to the hosting platform.

## File Naming Conventions

- Use kebab-case for HTML files: `article-name.html`
- Use lowercase for CSS and JS files: `style-name.css`
- Keep file names descriptive and consistent

## Code Style Guide

- Follow ESLint standard rules
- Use meaningful variable and function names
- Add comments for complex logic
- Ensure proper indentation and formatting
- Test on multiple screen sizes

## Security Notes

- All user inputs are escaped to prevent XSS
- No external dependencies except CDN-hosted libraries
- No form submissions (frontend-only implementation)