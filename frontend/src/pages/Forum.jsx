import { useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { forumPosts, forumCategories, forumStats } from '../data/forumMockData';

export default function Forum() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('latest');

  const filteredPosts = forumPosts
    .filter(post => {
      if (selectedCategory && post.categoryId !== selectedCategory) return false;
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          post.title.toLowerCase().includes(query) ||
          post.content.toLowerCase().includes(query) ||
          post.tags.some(tag => tag.toLowerCase().includes(query))
        );
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'latest') return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortBy === 'popular') return b.views - a.views;
      if (sortBy === 'mostLiked') return b.likes - a.likes;
      if (sortBy === 'mostReplies') return b.replies - a.replies;
      return 0;
    });

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes} мин. назад`;
    if (hours < 24) return `${hours} ч. назад`;
    if (days < 7) return `${days} дн. назад`;
    return date.toLocaleDateString('ru-RU');
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Python': 'bg-blue-100 text-blue-700',
      'JavaScript': 'bg-yellow-100 text-yellow-700',
      'React': 'bg-cyan-100 text-cyan-700',
      'Базы данных': 'bg-green-100 text-green-700',
      'DevOps': 'bg-orange-100 text-orange-700',
      'Общие вопросы': 'bg-purple-100 text-purple-700',
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="flex min-h-screen bg-purple-50">
      <Sidebar />

      <main className="flex-1 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Форум</h1>
            <p className="text-gray-600">Задавайте вопросы и делитесь знаниями с сообществом</p>
          </div>
          <button className="btn-primary flex items-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Новая тема</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <div className="card bg-gradient-to-br from-purple-500 to-lavender-500 text-white">
            <div className="text-2xl font-bold">{forumStats.totalPosts}</div>
            <div className="text-purple-100 text-sm">Тем</div>
          </div>
          <div className="card bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
            <div className="text-2xl font-bold">{forumStats.totalReplies}</div>
            <div className="text-blue-100 text-sm">Ответов</div>
          </div>
          <div className="card bg-gradient-to-br from-green-500 to-emerald-500 text-white">
            <div className="text-2xl font-bold">{forumStats.solvedQuestions}</div>
            <div className="text-green-100 text-sm">Решено</div>
          </div>
          <div className="card bg-gradient-to-br from-orange-500 to-red-500 text-white">
            <div className="text-2xl font-bold">{forumStats.totalUsers}</div>
            <div className="text-orange-100 text-sm">Участников</div>
          </div>
          <div className="card bg-gradient-to-br from-pink-500 to-rose-500 text-white">
            <div className="text-2xl font-bold">{forumStats.activeToday}</div>
            <div className="text-pink-100 text-sm">Онлайн сегодня</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Categories Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-4">Категории</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                    selectedCategory === null
                      ? 'bg-purple-100 text-purple-700'
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span>Все темы</span>
                    <span className="text-sm text-gray-500">{forumPosts.length}</span>
                  </div>
                </button>
                {forumCategories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-purple-100 text-purple-700'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span>{category.name}</span>
                      <span className="text-sm text-gray-500">{category.count}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Popular Tags */}
            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-4">Популярные теги</h3>
              <div className="flex flex-wrap gap-2">
                {['python', 'javascript', 'react', 'sql', 'docker', 'карьера', 'async', 'hooks'].map(tag => (
                  <button
                    key={tag}
                    onClick={() => setSearchQuery(tag)}
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm rounded-full transition-colors"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Posts List */}
          <div className="lg:col-span-3">
            {/* Search and Filter */}
            <div className="card mb-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <svg className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Поиск по темам..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input w-full pl-10"
                  />
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="input w-full sm:w-48"
                >
                  <option value="latest">Новые</option>
                  <option value="popular">Популярные</option>
                  <option value="mostLiked">По лайкам</option>
                  <option value="mostReplies">По ответам</option>
                </select>
              </div>
            </div>

            {/* Posts */}
            <div className="space-y-4">
              {filteredPosts.map(post => (
                <Link
                  key={post.id}
                  to={`/forum/${post.id}`}
                  className="card block hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="w-12 h-12 rounded-full bg-gray-200"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        {post.pinned && (
                          <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs font-medium rounded">
                            Закреплено
                          </span>
                        )}
                        {post.solved && (
                          <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded flex items-center gap-1">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            Решено
                          </span>
                        )}
                        <span className={`px-2 py-0.5 text-xs font-medium rounded ${getCategoryColor(post.category)}`}>
                          {post.category}
                        </span>
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-1 truncate">{post.title}</h3>
                      <p className="text-gray-600 text-sm line-clamp-2 mb-3">{post.content}</p>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <span className="font-medium text-gray-700">{post.author.name}</span>
                          {post.author.role === 'teacher' && (
                            <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">Преподаватель</span>
                          )}
                        </div>
                        <span>{formatDate(post.createdAt)}</span>
                        <div className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          {post.views}
                        </div>
                        <div className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                          {post.likes}
                        </div>
                        <div className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                          </svg>
                          {post.replies}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {post.tags.map(tag => (
                          <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}

              {filteredPosts.length === 0 && (
                <div className="card text-center py-12">
                  <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">Темы не найдены</h3>
                  <p className="text-gray-500">Попробуйте изменить параметры поиска</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
