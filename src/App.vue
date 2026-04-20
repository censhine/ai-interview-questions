<template>
  <div class="app-container">
    <!-- 顶部导航栏 -->
    <header class="header">
      <div class="header-content">
        <div class="logo">
          <span class="logo-icon">🤖</span>
          <h1>AI面试题库</h1>
        </div>
        <div class="header-actions">
          <a-button 
            type="text" 
            icon="📊" 
            @click="showStats = !showStats"
            class="stats-btn"
          >
            <span class="btn-text">进度</span>
          </a-button>
        </div>
      </div>
    </header>

    <!-- 分类标签 -->
    <div class="category-bar">
      <div class="category-scroll">
        <a-button
          v-for="cat in categories"
          :key="cat.id"
          :type="currentCategory === cat.id ? 'primary' : 'default'"
          class="category-btn"
          @click="filterByCategory(cat.id)"
        >
          <span class="cat-icon">{{ cat.icon }}</span>
          <span>{{ cat.name }}</span>
        </a-button>
      </div>
    </div>

    <!-- 聊天式题目列表 -->
    <div class="chat-container">
      <div class="messages-wrapper" ref="messagesContainer">
        <!-- 欢迎消息 -->
        <div class="message welcome-message">
          <div class="avatar ai-avatar">🤖</div>
          <div class="bubble welcome-bubble">
            <p class="welcome-title">👋 你好，面试准备助手！</p>
            <p>我帮你整理了<span class="highlight">{{ totalQuestions }}</span>道AI模块应用开发高频面试题，按四大模块分类。</p>
            <p class="welcome-hint">点击题目即可展开查看详细解析，支持按分类筛选哦~</p>
          </div>
        </div>

        <!-- 题目消息 -->
        <template v-for="question in filteredQuestions" :key="question.id">
          <!-- 问题气泡（用户侧） -->
          <div class="message user-message" @click="toggleQuestion(question.id)">
            <div class="avatar user-avatar">👤</div>
            <div class="bubble question-bubble">
              <div class="question-header">
                <span class="question-number">Q{{ question.id }}</span>
                <span class="question-title">{{ question.title }}</span>
                <span class="expand-icon" :class="{ expanded: expandedQuestions.includes(question.id) }">
                  {{ expandedQuestions.includes(question.id) ? '▾' : '▸' }}
                </span>
              </div>
            </div>
          </div>

          <!-- 答案气泡（AI侧）- 展开时显示 -->
          <div 
            v-if="expandedQuestions.includes(question.id)" 
            class="message ai-message"
            :data-question-id="question.id"
          >
            <div class="avatar ai-avatar">🤖</div>
            <div class="bubble answer-bubble">
              <!-- 答案摘要 -->
              <div class="answer-summary">
                <p>{{ question.answer.summary }}</p>
              </div>

              <!-- 关键点 -->
              <div class="key-points">
                <h4>💡 核心要点：</h4>
                <div 
                  v-for="(point, idx) in question.answer.keyPoints" 
                  :key="idx"
                  class="point-item"
                >
                  <span class="point-icon">{{ point.icon }}</span>
                  <div class="point-content">
                    <strong>{{ point.title }}：</strong>{{ point.content }}
                  </div>
                </div>
              </div>

              <!-- 对比表格（如果有） -->
              <div v-if="question.answer.comparison" class="comparison-section">
                <h4>{{ question.answer.comparison.title }}</h4>
                <div class="comparison-table">
                  <table>
                    <thead>
                      <tr>
                        <th>维度</th>
                        <th>RAG</th>
                        <th>微调</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="(row, idx) in question.answer.comparison.table" :key="idx">
                        <td>{{ row.dimension }}</td>
                        <td class="rag-cell">{{ row.rag }}</td>
                        <td class="ft-cell">{{ row.ft }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <!-- 架构图（如果有） -->
              <div v-if="question.answer.architecture" class="architecture-section">
                <h4>🏗️ 系统架构</h4>
                <div class="arch-layers">
                  <div 
                    v-for="(layer, idx) in question.answer.architecture.layers" 
                    :key="idx"
                    class="arch-layer"
                  >
                    <div class="layer-name">{{ layer.name }}</div>
                    <div class="layer-tech">⚙️ {{ layer.tech }}</div>
                    <div class="layer-modules">📦 {{ layer.modules }}</div>
                  </div>
                </div>
              </div>

              <!-- 结论 -->
              <div v-if="question.answer.conclusion" class="conclusion">
                <strong>📌 结论：</strong>{{ question.answer.conclusion }}
              </div>

              <!-- 实用提示 -->
              <div v-if="question.answer.practicalTip" class="practical-tip">
                <span>💡</span> {{ question.answer.practicalTip }}
              </div>

              <!-- 收起按钮 -->
              <a-button type="text" size="small" class="collapse-btn" @click.stop="toggleQuestion(question.id)">
                收起答案 ▸
              </a-button>
            </div>
          </div>
        </template>

        <!-- 空状态 -->
        <a-empty v-if="filteredQuestions.length === 0" description="该分类下暂无题目" />
      </div>

      <!-- 滚动到底部按钮 -->
      <a-button 
        v-show="showScrollBottom"
        type="primary" 
        shape="circle" 
        icon="⬇️"
        class="scroll-bottom-btn"
        @click="scrollToBottom"
      />
    </div>

    <!-- 统计面板 -->
    <a-drawer
      v-model:open="showStats"
      title="学习进度"
      placement="bottom"
      :height="300"
    >
      <div class="stats-content">
        <a-row :gutter="16">
          <a-col :span="12" v-for="cat in categories.filter(c => c.id !== 'all')" :key="cat.id">
            <div class="stat-card">
              <h4>{{ cat.icon }} {{ cat.name }}</h4>
              <a-progress 
                :percent="getCategoryProgress(cat.id)" 
                :strokeColor="getCategoryColor(cat.id)"
                :strokeWidth="12"
              />
              <span class="stat-count">{{ getCategoryCount(cat.id) }}题</span>
            </div>
          </a-col>
        </a-row>
        <div class="overall-progress">
          <h4>总体进度</h4>
          <a-progress 
            type="circle" 
            :percent="overallProgress"
            :format="formatPercent"
          />
        </div>
      </div>
    </a-drawer>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted } from 'vue';
import { interviewQuestions, categories } from './data/interview-questions.js';

// 状态
const currentCategory = ref('all');
const expandedQuestions = ref([]);
const showScrollBottom = ref(false);
const showStats = ref(false);
const messagesContainer = ref(null);

// 过滤题目
const filteredQuestions = computed(() => {
  if (currentCategory.value === 'all') {
    return interviewQuestions;
  }
  return interviewQuestions.filter(q => q.category === currentCategory.value);
});

// 总题目数
const totalQuestions = computed(() => interviewQuestions.length);

// 总体进度
const overallProgress = computed(() => {
  return Math.round((expandedQuestions.value.length / totalQuestions.value) * 100);
});

// 获取分类题目数
const getCategoryCount = (categoryId) => {
  if (categoryId === 'all') return totalQuestions.value;
  return interviewQuestions.filter(q => q.category === categoryId).length;
};

// 获取分类进度
const getCategoryProgress = (categoryId) => {
  const catQuestions = categoryId === 'all' 
    ? interviewQuestions 
    : interviewQuestions.filter(q => q.category === categoryId);
  if (catQuestions.length === 0) return 0;
  const catExpanded = catQuestions.filter(q => expandedQuestions.value.includes(q.id)).length;
  return Math.round((catExpanded / catQuestions.length) * 100);
};

// 获取分类颜色
const getCategoryColor = (categoryId) => {
  const colors = {
    'LLM基础概念': '#1890ff',
    '微调与训练': '#52c41a',
    'RAG': '#722ed1',
    '应用开发': '#fa8c16'
  };
  return colors[categoryId] || '#1890ff';
};

// 切换题目展开/收起
const toggleQuestion = async (id) => {
  await nextTick();
  if (expandedQuestions.value.includes(id)) {
    expandedQuestions.value = expandedQuestions.value.filter(qId => qId !== id);
  } else {
    expandedQuestions.value = [...expandedQuestions.value, id];
    // 滚动到新展开的题目
    await nextTick();
    scrollToExpandedQuestion(id);
  }
};

// 滚动到展开的题目
const scrollToExpandedQuestion = (id) => {
  nextTick(() => {
    const element = document.querySelector(`[data-question-id="${id}"]`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
};

// 滚动到底部
const scrollToBottom = () => {
  messagesContainer.value?.scrollTo({
    top: messagesContainer.value.scrollHeight,
    behavior: 'smooth'
  });
};

// 按分类筛选
const filterByCategory = (categoryId) => {
  currentCategory.value = categoryId;
  // 收起所有展开的题目
  expandedQuestions.value = [];
};

// 监听滚动显示/隐藏滚动到底部按钮
const handleScroll = () => {
  if (messagesContainer.value) {
    const { scrollTop, scrollHeight, clientHeight } = messagesContainer.value;
    showScrollBottom.value = scrollHeight - scrollTop > clientHeight + 200;
  }
};

// 监听展开题目变化，更新滚动按钮状态
watch(expandedQuestions, () => {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
    }
  });
}, { deep: true });

onMounted(() => {
  if (messagesContainer.value) {
    messagesContainer.value.addEventListener('scroll', handleScroll);
  }
});

// 进度格式化函数
const formatPercent = (percent) => `${percent}%`;
</script>

<style lang="less" scoped>
.app-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: linear-gradient(135deg, #e8f4fd 0%, #f0f7ff 50%, #fafbff 100%);
}

/* 顶部导航 */
.header {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  padding: 12px 16px;
  position: sticky;
  top: 0;
  z-index: 100;
  
  .header-content {
    max-width: 900px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .logo {
    display: flex;
    align-items: center;
    gap: 8px;
    
    .logo-icon {
      font-size: 24px;
    }
    
    h1 {
      margin: 0;
      font-size: 18px;
      background: linear-gradient(135deg, #1890ff, #722ed1);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      font-weight: 700;
    }
  }
  
  .stats-btn {
    color: #666;
    
    .btn-text {
      margin-left: 4px;
    }
  }
}

/* 分类标签栏 */
.category-bar {
  background: #fff;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
  
  .category-scroll {
    max-width: 900px;
    margin: 0 auto;
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding: 0 16px;
    scrollbar-width: none;
    
    &::-webkit-scrollbar {
      display: none;
    }
    
    .category-btn {
      white-space: nowrap;
      border-radius: 20px;
      height: 36px;
      padding: 0 16px;
      
      .cat-icon {
        margin-right: 4px;
      }
    }
  }
}

/* 聊天容器 */
.chat-container {
  flex: 1;
  overflow-y: auto;
  padding-bottom: 80px;
}

.messages-wrapper {
  max-width: 900px;
  margin: 0 auto;
  padding: 16px;
}

/* 消息样式 */
.message {
  display: flex;
  margin-bottom: 16px;
  align-items: flex-start;
}

.user-message {
  flex-direction: row-reverse;
  
  .avatar {
    order: -1;
  }
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}

.ai-avatar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.user-avatar {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

/* 气泡样式 */
.bubble {
  max-width: 75%;
  padding: 12px 16px;
  border-radius: 16px;
  position: relative;
  word-break: break-word;
}

.welcome-bubble {
  background: #fff;
  border: 1px solid #e8e8e8;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  
  .welcome-title {
    margin: 0 0 8px;
    font-size: 16px;
    font-weight: 600;
  }
  
  p {
    margin: 4px 0;
    color: #555;
    font-size: 14px;
    line-height: 1.6;
  }
  
  .highlight {
    color: #1890ff;
    font-weight: 600;
  }
  
  .welcome-hint {
    color: #999;
    font-size: 12px;
    margin-top: 8px;
  }
}

.question-bubble {
  background: linear-gradient(135deg, #1890ff 0%, #096dd9 100%);
  color: #fff;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(24, 144, 255, 0.2);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(24, 144, 255, 0.3);
  }
  
  .question-header {
    display: flex;
    align-items: center;
    gap: 8px;
    
    .question-number {
      background: rgba(255, 255, 255, 0.2);
      padding: 2px 8px;
      border-radius: 10px;
      font-size: 11px;
      flex-shrink: 0;
    }
    
    .question-title {
      flex: 1;
      font-size: 14px;
      line-height: 1.5;
    }
    
    .expand-icon {
      font-size: 12px;
      transition: transform 0.3s ease;
      flex-shrink: 0;
      
      &.expanded {
        transform: rotate(90deg);
      }
    }
  }
}

.answer-bubble {
  background: #fff;
  border: 1px solid #e8e8e8;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  
  .answer-summary {
    p {
      margin: 0 0 12px;
      color: #333;
      font-size: 14px;
      line-height: 1.6;
    }
  }
}

/* 关键点 */
.key-points {
  margin: 12px 0;
  
  h4 {
    margin: 0 0 8px;
    font-size: 13px;
    color: #666;
  }
  
  .point-item {
    display: flex;
    gap: 8px;
    padding: 8px;
    background: #f9f9fb;
    border-radius: 8px;
    margin-bottom: 6px;
    
    .point-icon {
      font-size: 16px;
      flex-shrink: 0;
    }
    
    .point-content {
      font-size: 13px;
      color: #555;
      line-height: 1.5;
    }
  }
}

/* 对比表格 */
.comparison-section {
  margin: 12px 0;
  
  h4 {
    margin: 0 0 8px;
    font-size: 13px;
    color: #666;
  }
  
  .comparison-table {
    overflow-x: auto;
    
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 12px;
      
      th {
        background: #fafafa;
        padding: 8px;
        text-align: left;
        font-weight: 600;
        border-bottom: 2px solid #e8e8e8;
      }
      
      td {
        padding: 8px;
        border-bottom: 1px solid #f0f0f0;
      }
      
      .rag-cell {
        color: #1890ff;
      }
      
      .ft-cell {
        color: #fa8c16;
      }
    }
  }
}

/* 架构图 */
.architecture-section {
  margin: 12px 0;
  
  h4 {
    margin: 0 0 8px;
    font-size: 13px;
    color: #666;
  }
  
  .arch-layers {
    display: flex;
    flex-direction: column;
    gap: 6px;
    
    .arch-layer {
      background: linear-gradient(135deg, #f0f7ff 0%, #fafbff 100%);
      border: 1px solid #d6e4ff;
      border-radius: 8px;
      padding: 10px;
      
      .layer-name {
        font-weight: 600;
        color: #1890ff;
        font-size: 13px;
        margin-bottom: 4px;
      }
      
      .layer-tech {
        font-size: 12px;
        color: #666;
        margin-bottom: 4px;
      }
      
      .layer-modules {
        font-size: 12px;
        color: #888;
      }
    }
  }
}

/* 结论和提示 */
.conclusion {
  background: #f6ffed;
  border: 1px solid #b7eb8f;
  border-radius: 8px;
  padding: 8px 12px;
  margin: 12px 0;
  font-size: 13px;
  color: #52c41a;
}

.practical-tip {
  display: flex;
  gap: 6px;
  background: #fffbe6;
  border: 1px solid #ffe58f;
  border-radius: 8px;
  padding: 8px 12px;
  margin: 12px 0;
  font-size: 13px;
  color: #d48806;
}

.collapse-btn {
  margin-top: 8px;
  color: #1890ff;
  padding: 4px 8px;
}

/* 滚动到底部按钮 */
.scroll-bottom-btn {
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 44px;
  height: 44px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 50;
}

/* 统计面板 */
.stats-content {
  .stat-card {
    background: #fafafa;
    border-radius: 8px;
    padding: 12px;
    margin-bottom: 12px;
    
    h4 {
      margin: 0 0 8px;
      font-size: 14px;
    }
    
    .stat-count {
      display: block;
      text-align: right;
      font-size: 12px;
      color: #999;
      margin-top: 4px;
    }
  }
  
  .overall-progress {
    text-align: center;
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px solid #f0f0f0;
    
    h4 {
      margin: 0 0 12px;
    }
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .header {
    padding: 10px 12px;
    
    h1 {
      font-size: 16px;
    }
    
    .btn-text {
      display: none;
    }
  }
  
  .category-bar {
    .category-scroll {
      padding: 0 12px;
      
      .category-btn {
        height: 32px;
        padding: 0 12px;
        font-size: 13px;
      }
    }
  }
  
  .messages-wrapper {
    padding: 12px;
  }
  
  .bubble {
    max-width: 85%;
    padding: 10px 14px;
  }
  
  .question-bubble {
    .question-header {
      .question-number {
        font-size: 10px;
        padding: 2px 6px;
      }
      
      .question-title {
        font-size: 13px;
      }
    }
  }
  
  .key-points,
  .comparison-section,
  .architecture-section {
    font-size: 12px;
  }
  
  .comparison-table table {
    font-size: 11px;
  }
  
  .scroll-bottom-btn {
    bottom: 16px;
    right: 16px;
    width: 40px;
    height: 40px;
  }
}

@media (max-width: 480px) {
  .bubble {
    max-width: 90%;
  }
  
  .welcome-bubble .welcome-title {
    font-size: 14px;
  }
  
  .key-points h4,
  .comparison-section h4,
  .architecture-section h4 {
    font-size: 12px;
  }
}
</style>
