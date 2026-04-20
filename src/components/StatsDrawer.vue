<template>
  <a-drawer
    :open="visible"
    title="学习进度"
    placement="bottom"
    :height="300"
    @update:open="$emit('update:visible', $event)"
  >
    <div class="stats-content">
      <a-row :gutter="16">
        <a-col :span="12" v-for="cat in categories.filter(c => c.id !== 'all')" :key="cat.id">
          <div class="stat-card">
            <h4>{{ cat.icon }} {{ cat.name }}</h4>
            <a-progress 
              :percent="getCategoryProgress(cat.id, questions, expandedIds)" 
              :strokeColor="getCategoryColor(cat.id)"
              :strokeWidth="12"
            />
            <span class="stat-count">{{ getCategoryCount(cat.id, questions) }}题</span>
          </div>
        </a-col>
      </a-row>
      <div class="overall-progress">
        <h4>总体进度</h4>
        <a-progress 
          type="circle" 
          :percent="Math.round((expandedIds.length / questions.length) * 100)"
          :format="formatPercent"
        />
      </div>
    </div>
  </a-drawer>
</template>

<script setup>
import { categories } from '../data/interview-questions.js';

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  questions: {
    type: Array,
    default: () => []
  },
  expandedIds: {
    type: Array,
    default: () => []
  }
});

defineEmits(['update:visible']);

// 获取分类题目数
const getCategoryCount = (categoryId, questions) => {
  return questions.filter(q => q.category === categoryId).length;
};

// 获取分类进度
const getCategoryProgress = (categoryId, questions, expandedIds) => {
  const catQuestions = questions.filter(q => q.category === categoryId);
  if (catQuestions.length === 0) return 0;
  const catExpanded = catQuestions.filter(q => expandedIds.includes(q.id)).length;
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

// 进度格式化函数
const formatPercent = (percent) => `${percent}%`;
</script>

<style lang="less" scoped>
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
</style>
