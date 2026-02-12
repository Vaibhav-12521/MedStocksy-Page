// Enhanced Blog Functionality with Authors, Related Articles, and Smooth Animations
const authors = {
    1: {name: 'Sarah Chen', role: 'Pharmacy Manager', avatar: 'SC'},
    2: {name: 'James Wilson', role: 'CRM Specialist', avatar: 'JW'},
    3: {name: 'Maria Garcia', role: 'Business Coach', avatar: 'MG'},
    4: {name: 'David Kim', role: 'Data Analyst', avatar: 'DK'},
    5: {name: 'Emma Roberts', role: 'Security Expert', avatar: 'ER'},
    6: {name: 'Alex Thompson', role: 'Compliance Officer', avatar: 'AT'}
};

const articles = {
    1: {icon: 'inventory_2', color: 'from-primary via-blue-400 to-success', category: 'Inventory', date: 'Feb 12, 2026', readTime: '5 min read'},
    2: {icon: 'people', color: 'from-warning via-orange-400 to-danger', category: 'CRM', date: 'Feb 10, 2026', readTime: '7 min read'},
    3: {icon: 'trending_up', color: 'from-success via-emerald-400 to-blue-400', category: 'Growth', date: 'Feb 08, 2026', readTime: '6 min read'},
    4: {icon: 'analytics', color: 'from-purple-400 via-pink-400 to-red-400', category: 'Analytics', date: 'Feb 06, 2026', readTime: '8 min read'},
    5: {icon: 'security', color: 'from-blue-400 via-cyan-400 to-green-400', category: 'Security', date: 'Feb 04, 2026', readTime: '7 min read'},
    6: {icon: 'health_and_safety', color: 'from-green-400 via-lime-400 to-emerald-500', category: 'Compliance', date: 'Feb 02, 2026', readTime: '6 min read'}
};

function openBlogPost(id, title, description) {
    sessionStorage.setItem('selectedBlog', JSON.stringify({id: id, title: title, description: description}));
    
    const article = articles[id] || {icon: 'article', color: 'from-primary to-success', category: 'Article', date: 'Today', readTime: '5 min read'};
    const author = authors[id] || {name: 'Medstocksy Team', role: 'Content Creator', avatar: 'MT'};
    
    // Get related articles
    const relatedIds = Object.keys(articles).filter(k => k != id).slice(0, 3);
    const relatedHTML = relatedIds.map(rid => {
        const rel = articles[rid];
        return `<div class="related-article-item" onclick="openBlogPost(${rid}, 'Article ${rid}', 'Explore more insights')">
            <div class="flex items-center gap-2 mb-2">
                <span class="material-symbols-outlined text-primary text-lg">${rel.icon}</span>
                <span class="text-xs font-bold text-primary uppercase">${rel.category}</span>
            </div>
            <p class="text-sm font-semibold text-text-main dark:text-white">Article ${rid}</p>
            <p class="text-xs text-text-muted dark:text-gray-400 mt-1">${rel.readTime}</p>
        </div>`;
    }).join('');

    const fullContent = `
        <div class="article-section aspect-video bg-gradient-to-br ${article.color} relative overflow-hidden w-full">
            <div class="absolute inset-0 flex items-center justify-center">
                <span class="material-symbols-outlined text-8xl text-white/30">${article.icon}</span>
            </div>
        </div>
        
        <div class="p-6 md:p-10 lg:p-12 max-w-4xl mx-auto">
            <!-- Header Section -->
            <div class="article-section">
                <div class="flex flex-wrap items-center gap-3 mb-6">
                    <span class="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 dark:bg-primary/20 border border-primary/30 text-primary text-xs font-bold">
                        <span class="material-symbols-outlined text-xs">tag</span>
                        ${article.category}
                    </span>
                    <span class="text-xs text-text-muted dark:text-gray-400 font-semibold">${article.readTime}</span>
                    <span class="text-xs text-text-muted dark:text-gray-400">•</span>
                    <span class="text-xs text-text-muted dark:text-gray-400">${article.date}</span>
                </div>
                <h1 class="text-3xl md:text-5xl font-black text-text-main dark:text-white mb-4 leading-tight">${title}</h1>
                <div class="w-full h-1 bg-gradient-to-r from-primary via-success to-transparent mb-6"></div>
            </div>

            <!-- Author Card -->
            <div class="article-section author-card my-6 md:my-8">
                <div class="author-avatar">${author.avatar}</div>
                <div>
                    <p class="font-bold text-text-main dark:text-white">${author.name}</p>
                    <p class="text-sm text-text-muted dark:text-gray-400">${author.role}</p>
                </div>
            </div>

            <!-- Main Content -->
            <div class="article-section space-y-6">
                <p class="text-lg text-text-muted dark:text-gray-300 leading-relaxed font-medium">${description}</p>
                <div class="bg-primary/5 dark:bg-primary/10 border-l-4 border-primary rounded-r-xl p-5 my-6">
                    <p class="text-text-main dark:text-white font-semibold flex items-center gap-2">
                        <span class="material-symbols-outlined text-primary">lightbulb</span>
                        Key Insight
                    </p>
                    <p class="text-text-muted dark:text-gray-300 mt-3 text-sm">
                        Discover practical approaches and industry-proven methods to implement immediately.
                    </p>
                </div>
            </div>

            <div class="article-section content-divider"></div>

            <!-- Learning Outcomes -->
            <div class="article-section">
                <h2 class="text-2xl font-bold text-text-main dark:text-white mb-6">What You'll Learn</h2>
                <ul class="space-y-3 text-text-muted dark:text-gray-300">
                    <li class="flex gap-3">
                        <span class="material-symbols-outlined text-success flex-shrink-0 mt-1">check_circle</span>
                        <span class="text-sm">Proven strategies in ${article.category.toLowerCase()}</span>
                    </li>
                    <li class="flex gap-3">
                        <span class="material-symbols-outlined text-success flex-shrink-0 mt-1">check_circle</span>
                        <span class="text-sm">Real-world case studies from successful pharmacies</span>
                    </li>
                    <li class="flex gap-3">
                        <span class="material-symbols-outlined text-success flex-shrink-0 mt-1">check_circle</span>
                        <span class="text-sm">Step-by-step actionable tips and approaches</span>
                    </li>
                    <li class="flex gap-3">
                        <span class="material-symbols-outlined text-success flex-shrink-0 mt-1">check_circle</span>
                        <span class="text-sm">Industry trends and future-proof strategies</span>
                    </li>
                </ul>
            </div>

            <div class="article-section content-divider"></div>

            <!-- CTA Section -->
            <div class="article-section">
                <h2 class="text-2xl font-bold text-text-main dark:text-white mb-6">Ready to Get Started?</h2>
                <div class="flex flex-wrap items-center gap-3">
                    <a href="../index.html#features" class="action-button bg-gradient-to-r from-primary to-primary/80 hover:from-blue-600 hover:to-primary text-white px-7 py-3 rounded-full font-bold transition-all active:scale-95 shadow-lg shadow-primary/40 inline-flex items-center gap-2 relative z-10">
                        <span class="material-symbols-outlined">launch</span>
                        Explore Features
                    </a>
                    <button onclick="closeAndNotify()" class="action-button bg-gray-100 dark:bg-gray-800 text-text-main dark:text-white px-7 py-3 rounded-full font-bold transition-all active:scale-95 inline-flex items-center gap-2 relative z-10">
                        <span class="material-symbols-outlined">bookmark</span>
                        Save for Later
                    </button>
                </div>
            </div>

            <div class="article-section content-divider"></div>

            <!-- Related Articles -->
            <div class="article-section">
                <h3 class="text-xl font-bold text-text-main dark:text-white mb-6">Explore More Articles</h3>
                <div class="related-articles">${relatedHTML}</div>
            </div>
        </div>
    `;
    
    document.getElementById('modalContent').innerHTML = fullContent;
    document.getElementById('blogModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeBlogModal() {
    const modal = document.getElementById('blogModal');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function closeAndNotify() {
    closeBlogModal();
    showNotification('✓ Article saved!');
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('blogModal');
    modal.addEventListener('click', function(e) {
        if (e.target === modal) closeBlogModal();
    });
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeBlogModal();
    });
});
