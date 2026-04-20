<template>
  <div class="chat-container">
    <div class="messages-wrapper" ref="messagesContainer">
      <!-- 欢迎消息 -->
      <WelcomeMessage />

      <!-- 题目消息 -->
      <template v-for="question in filteredQuestions" :key="question.id">
        <!-- 问题气泡 -->
        <QuestionItem 
          :question="question" 
          :is-expanded="expandedQuestions.includes(question.id)"
          @toggle="toggleQuestion(question.id)"
        />

        <!-- 答案气泡 - 展开时显示 -->
        <AnswerItem 
          v-if="expandedQuestions.includes(question.id)" 
          :question="question"
          @toggle="toggleQuestion(question.id)"
        />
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
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted } from 'vue';
import { interviewQuestions, categories } from '../data/interview-questions.js';
import WelcomeMessage from './WelcomeMessage.vue';
import QuestionItem from './QuestionItem.vue';
import AnswerItem from './AnswerItem.vue';

const props = defineProps({
  currentCategory: {
    type: String,
    default: 'all'
  },
  expandedQuestions: {
    type: Array,
    default: () => []
  }
});

const emit = defineEmits(['toggleQuestion', 'update:showScrollBottom']);

// 状态
const messagesContainer = ref(null);

// 过滤题目
const filteredQuestions = computed(() => {
  if (props.currentCategory === 'all') {
    return interviewQuestions;
  }
  return interviewQuestions.filter(q => q.category === props.currentCategory);
});

// 滚动到底部
const scrollToBottom = () => {
  messagesContainer.value?.scrollTo({
    top: messagesContainer.value.scrollHeight,
    behavior: 'smooth'
  });
};

// 切换题目展开/收起
const toggleQuestion = async (id) => {
  emit('toggleQuestion', id);
};

// 监听滚动显示/隐藏滚动到底部按钮
const handleScroll = () => {
  if (messagesContainer.value) {
    const { scrollTop, scrollHeight, clientHeight } = messagesContainer.value;
    emit('update:showScrollBottom', scrollHeight - scrollTop > clientHeight + 200);
  }
};

onMounted(() => {
  if (messagesContainer.value) {
    messagesContainer.value.addEventListener('scroll', handleScroll);
  }
});
</script>

<style lang="less" scoped>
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
</style>
