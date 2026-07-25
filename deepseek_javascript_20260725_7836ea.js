// 文章数据
const posts = [
    {
        id: 1,
        title: '我的第一篇博客',
        date: '2026-01-15',
        excerpt: '这是我开始写博客的第一篇文章...',
        content: '这里是文章的完整内容...'
    },
    {
        id: 2,
        title: 'JavaScript 技巧分享',
        date: '2026-01-20',
        excerpt: '分享一些实用的JavaScript开发技巧...',
        content: '详细内容...'
    },
    {
        id: 3,
        title: 'CSS 布局指南',
        date: '2026-01-25',
        excerpt: '现代CSS布局技术一览...',
        content: '详细内容...'
    }
];

// 渲染文章列表
function renderPosts() {
    const grid = document.getElementById('post-grid');
    const list = document.getElementById('post-list');
    
    if (grid) {
        grid.innerHTML = posts.slice(0, 3).map(post => `
            <div class="post-card" onclick="viewPost(${post.id})">
                <h3>${post.title}</h3>
                <div class="post-meta">${post.date}</div>
                <p class="post-excerpt">${post.excerpt}</p>
            </div>
        `).join('');
    }
    
    if (list) {
        list.innerHTML = posts.map(post => `
            <div class="post-item" onclick="viewPost(${post.id})">
                <h3>${post.title}</h3>
                <div class="post-meta">${post.date}</div>
            </div>
        `).join('');
    }
}

// 查看文章详情
function viewPost(id) {
    const post = posts.find(p => p.id === id);
    if (post) {
        // 简单展示 - 实际可以使用模态框或跳转到详情页
        alert(`标题: ${post.title}\n\n内容: ${post.content}`);
    }
}

// 主题切换
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    document.documentElement.setAttribute('data-theme', currentTheme);
    themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
    
    themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
    });
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    renderPosts();
    initTheme();
});

// 搜索功能（可选）
function searchPosts(query) {
    const results = posts.filter(post => 
        post.title.includes(query) || 
        post.excerpt.includes(query)
    );
    // 显示搜索结果...
}