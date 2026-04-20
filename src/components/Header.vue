<template>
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
          @click="$emit('toggleStats')"
          class="stats-btn"
        >
          <span class="btn-text">进度</span>
        </a-button>
      </div>
    </div>
  </header>
</template>

<style lang="less" scoped>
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
</style>
