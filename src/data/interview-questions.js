// AI模块应用开发面试高频题目数据

export const interviewQuestions = [
  // ========== 模块一：大语言模型（LLM）基础概念 ==========
  {
    id: 1,
    category: "LLM基础概念",
    categoryIcon: "🧠",
    title: "什么是 Transformer 架构？请解释自注意力机制（Self-Attention）的作用。",
    answer: {
      summary: "Transformer 是一种基于注意力机制的深度学习架构，由Google在2017年提出。它完全依赖自注意力机制来处理序列数据，摒弃了传统的RNN/CNN结构。",
      keyPoints: [
        { icon: "📐", title: "架构组成", content: "由Encoder和Decoder两部分组成，每个部分包含多层堆叠。每层包含自注意力机制和前馈神经网络。" },
        { icon: "🎯", title: "自注意力机制", content: "让序列中的每个词都能关注到序列中的所有其他词，动态计算词与词之间的关系权重。" },
        { icon: "🔢", title: "多头注意力", content: "使用多组不同的注意力计算，捕获不同子空间的信息，增强模型表达能力。" },
        { icon: "⚡", title: "位置编码", content: "由于Transformer没有序列处理顺序，通过位置编码注入词的位置信息。" }
      ],
      codeExample: null,
      practicalTip: "面试时可以画架构图来辅助说明，强调Transformer的并行计算优势。"
    }
  },
  {
    id: 2,
    category: "LLM基础概念",
    categoryIcon: "🧠",
    title: "什么是 Tokenizer？它如何影响模型的性能和成本？",
    answer: {
      summary: "Tokenizer是负责将文本转换为模型可处理的token（子词单元）的组件。它直接影响模型的输入长度、处理速度和API调用成本。",
      keyPoints: [
        { icon: "📝", title: "分词策略", content: "常见有BPE（字节对编码）、WordPiece、Unigram等。不同模型使用不同的Tokenizer配置。" },
        { icon: "💰", title: "成本控制", content: "API调用按token数量计费，Tokenizer效率直接影响成本。好的分词可以减少30-50%的token数。" },
        { icon: "⚙️", title: "特殊Token", content: "需要处理[CLS]、[SEP]、[PAD]等特殊token，以及系统提示词中的额外开销。" },
        { icon: "🌍", title: "多语言支持", content: "中文等亚洲语言通常需要更大的词表，可能产生更多token，需要选择合适的模型。" }
      ],
      codeExample: null,
      practicalTip: "可以举例说明：'人工智能'可能被分成'人工'+'智能'或保持完整，取决于训练数据的词表。"
    }
  },
  {
    id: 3,
    category: "LLM基础概念",
    categoryIcon: "🧠",
    title: "GPT、LLaMA、BLOOM 等开源模型的优缺点分别是什么？",
    answer: {
      summary: "不同模型各有侧重，选择需根据具体应用场景、资源限制和合规要求综合评估。",
      keyPoints: [
        { icon: "🅰️", title: "GPT系列", content: "OpenAI闭源，性能最强。GPT-4在推理、创作上表现优异，但需要API调用，有数据隐私风险。" },
        { icon: "🦙", title: "LLaMA(Meta)", content: "开源可商用，生态丰富。支持本地部署，适合企业私有化场景。LLaMA-2/3性能不断迭代提升。" },
        { icon: "🌸", title: "BLOOM(BigScience)", content: "多语言支持好，对中文等低资源语言友好。但推理速度较慢，生态相对较小。" },
        { icon: "📊", title: "选型建议", content: "云端API选GPT/Claude，本地部署选LLaMA/BLOOM，多语言场景考虑ChatGLM等中文优化模型。" }
      ],
      codeExample: null,
      practicalTip: "面试时可以结合具体业务场景来讨论选型，比如数据安全要求、预算限制等。"
    }
  },
  {
    id: 4,
    category: "LLM基础概念",
    categoryIcon: "🧠",
    title: "大语言模型存在哪些固有局限性？如何缓解？",
    answer: {
      summary: "大语言模型存在幻觉、上下文窗口限制、知识截止、推理能力不足等固有局限性，需要通过多种技术手段来缓解。",
      keyPoints: [
        { icon: "🔮", title: "幻觉问题", content: "模型可能生成看似合理但实际错误的内容。缓解：RAG检索增强、事实核查、引用来源。" },
        { icon: "📏", title: "上下文窗口", content: "虽然支持长文本（32K-1M token），但超长上下文会影响注意力质量和响应速度。缓解：分段处理、摘要压缩。" },
        { icon: "📅", title: "知识截止", content: "模型训练数据有截止时间，无法知道新知识。缓解：RAG实时检索、定期微调更新知识。" },
        { icon: "🧩", title: "推理能力", content: "复杂逻辑推理、数学计算仍有不足。缓解：工具调用（Code Interpreter）、思维链提示、外部计算器。" }
      ],
      codeExample: null,
      practicalTip: "这是高频考点，建议准备实际案例说明你如何解决过这些问题。"
    }
  },

  // ========== 模块二：微调与训练 ==========
  {
    id: 5,
    category: "微调与训练",
    categoryIcon: "🔧",
    title: "全量微调和 LoRA（低秩微调）的区别是什么？各自的适用场景？",
    answer: {
      summary: "全量微调更新所有参数，效果最好但成本高昂；LoRA通过低秩分解只更新少量参数，效率高但可能略逊于全量微调。",
      keyPoints: [
        { icon: "🔄", title: "全量微调", content: "更新模型所有参数，效果最好但需要大量GPU资源和数据。适用于数据量大、领域差异大的场景。" },
        { icon: "📉", title: "LoRA原理", content: "冻结原模型参数，在注意力层注入可训练的低秩分解矩阵。只更新少量参数（<1%）。" },
        { icon: "💡", title: "Rank选择", content: "rank值越大表达能力越强但参数量也越多。通常8-64即可，根据任务复杂度调整。" },
        { icon: "🎯", title: "适用场景", content: "全量微调：数据充足、追求极致效果。LoRA：资源有限、快速迭代、多任务场景。" }
      ],
      codeExample: null,
      practicalTip: "可以展示LoRA的矩阵分解公式：W' = W + BA，其中B(m×r)和A(r×d)，r远小于原始维度。"
    }
  },
  {
    id: 6,
    category: "微调与训练",
    categoryIcon: "🔧",
    title: "如何进行数据清洗和构造高质量的 SFT（监督微调）数据集？",
    answer: {
      summary: "高质量的数据集是SFT成功的关键。需要系统化的数据清洗流程和严格的质量控制标准。",
      keyPoints: [
        { icon: "🧹", title: "数据清洗", content: "去重、去噪、格式标准化、敏感信息脱敏。使用规则+模型双重过滤。" },
        { icon: "📋", title: "指令构造", content: "遵循Input-Output格式，覆盖多种任务类型（分类、生成、提取、推理等）。" },
        { icon: "⚖️", title: "数据平衡", content: "确保各领域、各难度、各语言的数据分布合理，避免偏差。" },
        { icon: "✅", title: "质量评估", content: "人工标注评估集，计算准确率、一致性等指标。建立数据版本管理。" }
      ],
      codeExample: null,
      practicalTip: "建议准备一个实际的数据集构建案例，说明从原始数据到可用数据集的完整流程。"
    }
  },
  {
    id: 7,
    category: "微调与训练",
    categoryIcon: "🔧",
    title: "什么是 RLHF？PPO 和 DPO/GRPO 有什么区别？",
    answer: {
      summary: "RLHF（基于人类反馈的强化学习）是让AI输出符合人类偏好的关键技术。PPO是经典方法，DPO/GRPO是更简洁的替代方案。",
      keyPoints: [
        { icon: "👤", title: "RLHF流程", content: "①预训练 ②监督微调 ③奖励模型训练 ④PPO优化。让输出更符合人类期望。" },
        { icon: "📝", title: "PPO方法", content: "需要训练独立的奖励模型，使用PPO算法优化。效果好但流程复杂，训练不稳定。" },
        { icon: "🎯", title: "DPO方法", content: "直接优化策略，无需独立奖励模型。通过偏好数据直接学习最优策略，更简单稳定。" },
        { icon: "🚀", title: "GRPO方法", content: "Group Relative PPO，不使用奖励模型，通过组内相对排序计算优势。节省资源且效果相当。" }
      ],
      codeExample: null,
      practicalTip: "这是进阶考点，建议了解各方法的数学原理和适用场景。"
    }
  },
  {
    id: 8,
    category: "微调与训练",
    categoryIcon: "🔧",
    title: "训练大模型时如何评估模型是否存在过拟合或欠拟合？",
    answer: {
      summary: "通过训练/验证损失曲线、交叉验证和具体任务指标来综合判断模型的拟合状态。",
      keyPoints: [
        { icon: "📈", title: "损失曲线分析", content: "训练损失持续下降但验证损失上升 = 过拟合。两者都高 = 欠拟合。" },
        { icon: "🔄", title: "交叉验证", content: "K折交叉验证，确保模型在不同数据子集上表现稳定。" },
        { icon: "📊", title: "具体指标", content: "根据任务选择指标：分类用Accuracy/F1，生成用BLEU/ROUGE/LBERT相似度。" },
        { icon: "🛠️", title: "解决方案", content: "过拟合：增加正则化、Dropout、早停、数据增强。欠拟合：增加容量、调整学习率。" }
      ],
      codeExample: null,
      practicalTip: "可以展示训练曲线图来说明过拟合和欠拟合的特征。"
    }
  },

  // ========== 模块三：RAG（检索增强生成）==========
  {
    id: 9,
    category: "RAG",
    categoryIcon: "🔍",
    title: "什么是 RAG？它相比微调有什么优势？",
    answer: {
      summary: "RAG（Retrieval-Augmented Generation，检索增强生成）是一种将外部知识库与大语言模型结合的架构。核心思路是：先通过检索从知识库中找到相关文档，再将这些文档作为上下文输入给大模型进行回答。",
      keyPoints: [
        { icon: "📚", title: "知识入库", content: "文档分块 → 向量化 → 存入向量数据库。关键技术：Embedding模型、分块策略（Chunking）。" },
        { icon: "🔎", title: "检索阶段", content: "用户问题向量化 → 相似度匹配 → 召回Top-K文档。技术：FAISS、余弦相似度、Hybrid Search。" },
        { icon: "✍️", title: "生成阶段", content: "检索结果 + 原始问题 → 拼接Prompt → 大模型回答。关键：Context窗口管理、Prompt工程。" },
        { icon: "🔄", title: "反馈优化", content: "用户评价/人工标注 → 优化检索和生成策略。建立自动化评估Pipeline。" }
      ],
      comparison: {
        title: "RAG vs 微调对比",
        table: [
          { dimension: "知识更新", rag: "实时，只需更新知识库", ft: "需重新训练/微调模型" },
          { dimension: "数据敏感性", rag: "支持隐私隔离（不在训练集）", ft: "需处理合规问题" },
          { dimension: "成本", rag: "较低（无需重训模型）", ft: "较高（需GPU资源）" },
          { dimension: "适用场景", rag: "动态知识、外部文档问答", ft: "特定风格/格式输出" },
          { dimension: "幻觉率", rag: "低（有事实依据）", ft: "可能仍有幻觉" }
        ]
      },
      conclusion: "RAG 更适合企业级知识管理场景，微调更适合风格/格式定制。两者结合效果最好（RAG for 事实 + Fine-Tuning for 风格）。",
      practicalTip: "这是最高频的考点之一，建议深入理解每个环节的技术选型。"
    }
  },
  {
    id: 10,
    category: "RAG",
    categoryIcon: "🔍",
    title: "如何解决大模型上下文窗口有限的问题？",
    answer: {
      summary: "虽然现代模型支持长上下文（32K-1M token），但在实际应用中仍需通过多种策略来优化。",
      keyPoints: [
        { icon: "📏", title: "滑动窗口", content: "将长文档分成重叠的窗口分别处理，合并结果。注意边界信息的完整性。" },
        { icon: "📑", title: "分段检索", content: "将文档分块后分别检索，只保留最相关的片段。结合重排序（Re-ranking）提升精度。" },
        { icon: "🗜️", title: "摘要压缩", content: "对长文档先做摘要，再用摘要进行检索。可用Tree-of-Content方法层次化处理。" },
        { icon: "🏗️", title: "架构优化", content: "使用支持长上下文的模型（如128K/1M版本），或利用FlashAttention等高效注意力实现。" }
      ],
      codeExample: null,
      practicalTip: "可以讨论具体场景下的权衡：精度vs速度、成本vs效果。"
    }
  },
  {
    id: 11,
    category: "RAG",
    categoryIcon: "🔍",
    title: "向量数据库（Vector DB）的作用是什么？请介绍几种常用算法。",
    answer: {
      summary: "向量数据库专门用于存储和检索高维向量嵌入，支持高效的相似度搜索，是RAG系统的核心组件。",
      keyPoints: [
        { icon: "📊", title: "核心作用", content: "存储文本的向量表示，支持快速近似最近邻（ANN）搜索，找到与查询最相似的文档。" },
        { icon: "🔬", title: "Faiss(Meta)", content: "支持多种索引类型（IVF、HNSW、PQ），性能优异，适合大规模数据。" },
        { icon: "🌊", title: "Milvus", content: "开源分布式向量数据库，支持多租户、水平扩展。适合企业级部署。" },
        { icon: "🧮", title: "相似度算法", content: "余弦相似度（最常用）、欧氏距离、点积等。不同算法适用于不同场景。" }
      ],
      codeExample: null,
      practicalTip: "建议了解主流向量数据库的对比：Milvus、Pinecone、Weaviate、Chroma等。"
    }
  },
  {
    id: 12,
    category: "RAG",
    categoryIcon: "🔍",
    title: "如何处理 RAG 中的长文档检索？",
    answer: {
      summary: "长文档检索是RAG的核心挑战，需要综合运用分块策略、重排序和多跳检索等技术。",
      keyPoints: [
        { icon: "📄", title: "层次化分块", content: "按文档结构（章节→段落→句子）分层切分，保持语义完整性。可用Markdown/HTML解析器。" },
        { icon: "🔗", title: "多跳检索", content: "复杂问题需要多次检索。使用Chain-of-Verification或HyDe等策略逐步获取信息。" },
        { icon: "🎯", title: "重排序（Re-ranking）", content: "初检后用更精确的模型对结果重新排序。如BGE-Reranker、Cohere Rerank等。" },
        { icon: "🧩", title: "自适应分块", content: "根据内容语义自动确定分块边界，而非固定长度。保持上下文连贯性。" }
      ],
      codeExample: null,
      practicalTip: "可以展示一个实际的分块策略对比，说明不同方法的效果差异。"
    }
  },

  // ========== 模块四：应用开发与工程实践==========
  {
    id: 13,
    category: "应用开发",
    categoryIcon: "🏗️",
    title: "请设计一个企业级 AI 客服系统，包括架构、技术栈和关键模块。",
    answer: {
      summary: "企业级AI客服系统需要综合考虑多渠道接入、智能路由、知识管理、安全合规等多个维度。",
      keyPoints: [
        { icon: "🌐", title: "接入层", content: "API Gateway、WebSocket实现多渠道接入（Web/App/微信/钉钉）。支持文本、图片、语音多种格式。" },
        { icon: "⚙️", title: "业务层", content: "FastAPI/Node.js实现意图识别、路由分发、会话管理。支持人机协同切换。" },
        { icon: "🤖", title: "AI引擎层", content: "LLM + RAG Pipeline。包含Embedding、向量检索、Prompt模板管理、工具调用等模块。" },
        { icon: "💾", title: "基础设施层", content: "Redis缓存、PostgreSQL持久化、Milvus向量存储。日志审计、监控告警系统。" }
      ],
      architecture: {
        layers: [
          { name: "接入层", tech: "API Gateway, WebSocket", modules: "多渠道接入、身份认证、限流" },
          { name: "业务层", tech: "FastAPI / Node.js", modules: "意图识别、路由分发、会话管理" },
          { name: "AI引擎层", tech: "LLM + RAG Pipeline", modules: "Embedding、向量检索、Prompt模板" },
          { name: "基础设施层", tech: "Redis, PostgreSQL, Milvus", modules: "缓存、日志审计、向量存储" }
        ]
      },
      practicalTip: "建议准备架构图，并说明各模块之间的数据流和依赖关系。"
    }
  },
  {
    id: 14,
    category: "应用开发",
    categoryIcon: "🏗️",
    title: "如何在应用中控制大模型输出的质量和安全性？",
    answer: {
      summary: "需要从Prompt设计、内容过滤、输出验证等多个层面建立完整的安全保障体系。",
      keyPoints: [
        { icon: "📝", title: "Prompt工程", content: "设计结构化Prompt，明确输出格式要求。使用System Prompt设定行为边界。" },
        { icon: "🚫", title: "内容过滤", content: "输入输出双向过滤敏感词、PII信息。使用内容安全API（如Azure Content Safety）。" },
        { icon: "✅", title: "输出验证", content: "对模型输出进行格式校验、事实核查、逻辑一致性检查。不合规内容需要重新生成。" },
        { icon: "📋", title: "人工审核", content: "高风险场景引入人工审核流程。建立反馈机制持续优化模型表现。" }
      ],
      codeExample: null,
      practicalTip: "可以分享你实际处理过的安全案例，比如如何处理敏感信息或对抗攻击。"
    }
  },
  {
    id: 15,
    category: "应用开发",
    categoryIcon: "🏗️",
    title: "什么是 Prompt Engineering？请列举几种常见的 Prompt 设计技巧。",
    answer: {
      summary: "Prompt Engineering是通过精心设计输入提示来引导模型产生期望输出的技术，是AI应用开发的核心技能。",
      keyPoints: [
        { icon: "📋", title: "角色设定", content: "给模型指定明确的角色（如'你是一位资深医生'），引导特定领域的输出风格。" },
        { icon: "📝", title: "结构化Prompt", content: "使用XML标签、Markdown等结构化格式组织信息，如<context>...</context><question>...</question>" },
        { icon: "💭", title: "思维链（CoT）", content: "引导模型展示推理过程：'请逐步思考'、'让我分析一下'。显著提升复杂任务表现。" },
        { icon: "🔄", title: "少样本学习", content: "提供几个示例（Few-shot），帮助模型理解期望的输出格式和风格。" }
      ],
      codeExample: null,
      practicalTip: "这是必考考点，建议准备多个实际Prompt案例对比效果。"
    }
  },
  {
    id: 16,
    category: "应用开发",
    categoryIcon: "🏗️",
    title: "模型推理优化有哪些常用方法？（量化、蒸馏、vLLM等）",
    answer: {
      summary: "推理优化是降低AI应用成本、提升响应速度的关键技术，需要从模型、框架、系统多个层面优化。",
      keyPoints: [
        { icon: "📉", title: "量化", content: "FP16→INT8/INT4，减少显存占用2-4倍。注意校准数据的选择，避免精度损失过大。" },
        { icon: "🎓", title: "知识蒸馏", content: "用大模型指导小模型训练，将知识迁移到小型模型。可在保持性能的同时减少90%参数。" },
        { icon: "🚀", title: "vLLM", content: "高吞吐量推理框架，支持PagedAttention、连续批处理。比官方实现快2-4倍。" },
        { icon: "⚡", title: "其他优化", content: "KV Cache、Speculative Decoding、模型并行/流水线并行等。" }
      ],
      codeExample: null,
      practicalTip: "可以展示量化前后的性能对比数据，以及精度损失的权衡分析。"
    }
  },
  {
    id: 17,
    category: "应用开发",
    categoryIcon: "🏗️",
    title: "你如何评估一个 AI 模型应用的业务价值？",
    answer: {
      summary: "AI应用评估需要建立多维度的指标体系，涵盖质量、性能、用户体验和商业价值。",
      keyPoints: [
        { icon: "📊", title: "质量指标", content: "准确率、召回率、F1、BLEU、ROUGE等。人工评估与自动指标结合。" },
        { icon: "⏱️", title: "性能指标", content: "首字延迟（TTFT）、每秒token数、P95/P99响应时间。影响用户体验的关键指标。" },
        { icon: "😊", title: "用户体验", content: "用户满意度评分、任务完成率、人工介入率。通过A/B测试持续优化。" },
        { icon: "💰", title: "商业价值", content: "成本效益分析：节省人力成本vs API费用。ROI计算、转化率提升等。" }
      ],
      codeExample: null,
      practicalTip: "建议准备一个完整的评估案例，说明如何从多个维度量化AI应用的价值。"
    }
  }
];

export const categories = [
  { id: "all", name: "全部题目", icon: "📋" },
  { id: "LLM基础概念", name: "LLM基础概念", icon: "🧠" },
  { id: "微调与训练", name: "微调与训练", icon: "🔧" },
  { id: "RAG", name: "RAG", icon: "🔍" },
  { id: "应用开发", name: "应用开发", icon: "🏗️" }
];
