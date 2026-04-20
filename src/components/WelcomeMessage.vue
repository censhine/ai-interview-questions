<template>
  <div class="message welcome-message">
    <div class="avatar ai-avatar">🤖</div>
    <div class="bubble welcome-bubble">
      <p class="welcome-title">👋 你好，面试准备助手！</p>
      <p>我帮你整理了<span class="highlight">{{ totalQuestions }}</span>道AI模块应用开发高频面试题，按四大模块分类。</p>
      <p class="welcome-hint">点击题目即可展开查看详细解析，支持按分类筛选哦~</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { interviewQuestions } from '../data/interview-questions.js';

const totalQuestions = computed(() => interviewQuestions.length);
</script>

<style lang="less" scoped>
.message {
  display: flex;
  margin-bottom: 16px;
  align-items: flex-start;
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
</style>
