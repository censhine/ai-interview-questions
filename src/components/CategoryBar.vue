<template>
  <div class="category-bar">
    <div class="category-scroll">
      <a-button
        v-for="cat in categories"
        :key="cat.id"
        :type="currentCategory === cat.id ? 'primary' : 'default'"
        class="category-btn"
        @click="$emit('selectCategory', cat.id)"
      >
        <span class="cat-icon">{{ cat.icon }}</span>
        <span>{{ cat.name }}</span>
      </a-button>
    </div>
  </div>
</template>

<script setup>
import { categories } from '../data/interview-questions.js';

defineProps({
  currentCategory: {
    type: String,
    default: 'all'
  }
});

defineEmits(['selectCategory']);
</script>

<style lang="less" scoped>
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
</style>
