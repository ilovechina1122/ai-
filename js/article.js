// 文章页面交互脚本 - 赛博朋克主题

// DOM 加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    initializeArticle();
    initializeScrollSpy();
    initializeCodeHighlighting();
    initializeComments();
    initializeReadingProgress();
});

// 初始化文章页面
function initializeArticle() {
    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 返回顶部按钮
    const backToTop = document.createElement('button');
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTop.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(45deg, var(--primary-neon), var(--secondary-neon));
        border: none;
        border-radius: 50%;
        color: var(--darker-bg);
        font-size: 1.2rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        box-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
        z-index: 1000;
    `;
    document.body.appendChild(backToTop);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.style.opacity = '1';
            backToTop.style.visibility = 'visible';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.visibility = 'hidden';
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 滚动监听 - 文章导航高亮
function initializeScrollSpy() {
    const articleHeadings = document.querySelectorAll('.article-body h2, .article-body h3');
    const navLinks = document.querySelectorAll('.article-nav a');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                // 这里可以更新文章内导航的高亮状态
            }
        });
    }, {
        threshold: 0.5
    });

    articleHeadings.forEach(heading => {
        heading.id = heading.textContent.replace(/\s+/g, '-').toLowerCase();
        observer.observe(heading);
    });
}

// 代码高亮增强
function initializeCodeHighlighting() {
    // 添加代码块复制按钮
    const codeBlocks = document.querySelectorAll('pre');
    codeBlocks.forEach(block => {
        const copyButton = document.createElement('button');
        copyButton.className = 'copy-button';
        copyButton.innerHTML = '<i class="fas fa-copy"></i>';
        copyButton.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            background: rgba(0, 0, 0, 0.7);
            border: 1px solid var(--primary-neon);
            border-radius: 5px;
            padding: 5px 10px;
            color: var(--primary-neon);
            cursor: pointer;
            font-size: 0.9rem;
            transition: all 0.3s ease;
        `;

        block.style.position = 'relative';
        block.appendChild(copyButton);

        copyButton.addEventListener('click', async () => {
            const code = block.textContent;
            try {
                await navigator.clipboard.writeText(code);
                copyButton.innerHTML = '<i class="fas fa-check"></i>';
                copyButton.style.background = 'rgba(0, 255, 0, 0.2)';

                setTimeout(() => {
                    copyButton.innerHTML = '<i class="fas fa-copy"></i>';
                    copyButton.style.background = 'rgba(0, 0, 0, 0.7)';
                }, 2000);
            } catch (err) {
                console.error('复制失败:', err);
            }
        });

        copyButton.addEventListener('mouseenter', () => {
            copyButton.style.background = 'rgba(0, 255, 255, 0.2)';
            copyButton.style.boxShadow = '0 0 10px var(--primary-neon)';
        });

        copyButton.addEventListener('mouseleave', () => {
            if (!copyButton.innerHTML.includes('check')) {
                copyButton.style.background = 'rgba(0, 0, 0, 0.7)';
                copyButton.style.boxShadow = 'none';
            }
        });
    });
}

// 评论区功能
function initializeComments() {
    const commentForm = document.querySelector('.comment-form');
    if (commentForm) {
        const textarea = commentForm.querySelector('textarea');
        const submitButton = commentForm.querySelector('.btn-submit');

        submitButton.addEventListener('click', (e) => {
            e.preventDefault();
            const commentText = textarea.value.trim();

            if (commentText) {
                addComment(commentText);
                textarea.value = '';
                showNotification('评论发表成功！');
            }
        });

        textarea.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && e.ctrlKey) {
                submitButton.click();
            }
        });
    }
}

// 添加评论
function addComment(text) {
    const commentsList = document.querySelector('.comments-list');
    const newComment = document.createElement('div');
    newComment.className = 'comment fade-in';

    const now = new Date();
    const timeString = '刚刚'; // 简化处理，实际应该计算时间差

    newComment.innerHTML = `
        <img src="https://picsum.photos/seed/user${Math.random()}/40/40" alt="用户头像" class="comment-avatar">
        <div class="comment-content">
            <div class="comment-header">
                <span class="comment-author">访客${Math.floor(Math.random() * 1000)}</span>
                <span class="comment-time">${timeString}</span>
            </div>
            <p class="comment-text">${escapeHtml(text)}</p>
        </div>
    `;

    commentsList.insertBefore(newComment, commentsList.firstChild);

    // 添加动画效果
    setTimeout(() => {
        newComment.style.opacity = '1';
        newComment.style.transform = 'translateX(0)';
    }, 10);
}

// HTML 转义
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 显示通知
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, var(--primary-neon), var(--secondary-neon));
        color: var(--darker-bg);
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// 阅读进度追踪
function initializeReadingProgress() {
    const articleBody = document.querySelector('.article-body');
    if (!articleBody) return;

    let startTime = Date.now();
    let readWords = 0;

    // 记录阅读时间
    window.addEventListener('scroll', () => {
        const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        localStorage.setItem(`article-${window.location.pathname}-progress`, scrollPercentage);
    });

    // 计算阅读速度
    const wordCount = articleBody.textContent.trim().split(/\s+/).length;
    const readingTime = Math.ceil(wordCount / 200); // 假设每分钟读200字

    // 在文章末尾添加阅读统计
    const statsDiv = document.createElement('div');
    statsDiv.className = 'article-stats';
    statsDiv.style.cssText = `
        text-align: center;
        padding: 2rem;
        margin-top: 3rem;
        background: rgba(0, 255, 255, 0.05);
        border: 1px solid rgba(0, 255, 255, 0.2);
        border-radius: 10px;
        color: var(--text-secondary);
    `;

    statsDiv.innerHTML = `
        <p><i class="fas fa-book-open"></i> 预计阅读时间：${readingTime} 分钟</p>
        <p><i class="fas fa-file-word"></i> 字数统计：${wordCount.toLocaleString()}</p>
    `;

    articleBody.appendChild(statsDiv);
}

// 添加通知动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }

    .fade-in {
        opacity: 0;
        transform: translateX(-20px);
        transition: opacity 0.3s ease, transform 0.3s ease;
    }
`;
document.head.appendChild(style);

// 键盘快捷键
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + R 刷新页面
    if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
        e.preventDefault();
        if (confirm('确定要刷新页面吗？未保存的更改将会丢失。')) {
            location.reload();
        }
    }

    // Ctrl/Cmd + S 保存
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        showNotification('提示：保存功能需要后端支持');
    }

    // Esc 关闭弹窗
    if (e.key === 'Escape') {
        const notifications = document.querySelectorAll('.notification');
        notifications.forEach(n => n.remove());
    }
});

// 错误处理
window.addEventListener('error', (e) => {
    console.error('Article Page Error:', e.message);
    showNotification('发生了一个错误，请刷新页面重试');
});

// 优化性能 - 防抖函数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 使用防抖处理滚动事件
const debouncedScroll = debounce(() => {
    // 处理滚动相关逻辑
    const scrollY = window.scrollY;
    // 这里可以添加更多滚动相关的处理逻辑
}, 100);

window.addEventListener('scroll', debouncedScroll);