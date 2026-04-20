<template>
  <div class="app-container">
    <!-- 顶部导航栏 -->
    <Header @toggleStats="showStats = !showStats" />

    <!-- 分类标签 -->
    <CategoryBar 
      :current-category="currentCategory" 
      @selectCategory="filterByCategory"
    />

    <!-- 聊天容器 -->
    <ChatContainer 
      :current-category="currentCategory"
      :expanded-questions="expandedQuestions"
      @toggleQuestion="toggleQuestion"
      v-model:showScrollBottom="showScrollBottom"
    />

    <!-- 统计面板 -->
    <StatsDrawer 
      v-model:visible="showStats"
      :questions="interviewQuestions"
      :expanded-ids="expandedQuestions"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted } from 'vue';
import { interviewQuestions } from './data/interview-questions.js';
import Header from './components/Header.vue';
import CategoryBar from './components/CategoryBar.vue';
import ChatContainer from './components/ChatContainer.vue';
import StatsDrawer from './components/StatsDrawer.vue';

// 状态
const currentCategory = ref('all');
const expandedQuestions = ref([]);
const showScrollBottom = ref(false);
const showStats = ref(false);

// 按分类筛选
const filterByCategory = (categoryId) => {
  currentCategory.value = categoryId;
  // 收起所有展开的题目
  expandedQuestions.value = [];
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

// 监听展开题目变化，更新滚动按钮状态
watch(expandedQuestions, () => {
  nextTick(() => {
    // 滚动到页面底部
    const container = document.querySelector('.chat-container');
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  });
}, { deep: true });

onMounted(() => {
  // 初始化滚动容器
  nextTick(() => {
    const container = document.querySelector('.chat-container');
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  });
});
</script>

<style lang="less" scoped>
.app-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: linear-gradient(135deg, #e8f4fd 0%, #f0f7ff 50%, #fafbff 100%);
}
</style>
