<template>
  <div class="message ai-message" :data-question-id="question.id">
    <div class="avatar ai-avatar">🤖</div>
    <div class="bubble answer-bubble">
      <!-- 答案摘要 -->
      <div class="answer-summary" v-if="question.answer.summary">
        <p>{{ question.answer.summary }}</p>
      </div>

      <!-- 关键点 -->
      <div class="key-points" v-if="question.answer.keyPoints && question.answer.keyPoints.length">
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
                <th v-for="(header, idx) in question.answer.comparison.headers" :key="idx">{{ header }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, idx) in question.answer.comparison.table" :key="idx">
                <td>{{ row.dimension }}</td>
                <td class="rag-cell" v-if="row.rag">{{ row.rag }}</td>
                <td class="ft-cell" v-if="row.ft">{{ row.ft }}</td>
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
      <a-button type="text" size="small" class="collapse-btn" @click="$emit('toggle', question.id)">
        收起答案 ▸
      </a-button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  question: {
    type: Object,
    required: true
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
</style>
