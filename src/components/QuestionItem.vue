<template>
  <div class="message user-message" @click="$emit('toggle', question.id)">
    <div class="avatar user-avatar">👤</div>
    <div class="bubble question-bubble">
      <div class="question-header">
        <span class="question-number">Q{{ question.id }}</span>
        <span class="question-title">{{ question.title }}</span>
        <span class="expand-icon" :class="{ expanded: isExpanded }">
          {{ isExpanded ? '▾' : '▸' }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  question: {
    type: Object,
    required: true
  },
  isExpanded: {
    type: Boolean,
    default: false
  }
});

defineEmits(['toggle']);
</script>

<style lang="less" scoped>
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

.user-avatar {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.bubble {
  max-width: 75%;
  padding: 12px 16px;
  border-radius: 16px;
  position: relative;
  word-break: break-word;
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
</style>
