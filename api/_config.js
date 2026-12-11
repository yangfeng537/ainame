// ============================================
// api/_config.js — 公共模型配置表（被 name / history / models 接口复用）
// 练习三：AI 起名平台
// 加新模型 = 在 modelConfigMap 里加一项配置，调用代码一行都不用改
// 密钥全部从环境变量读取，不写死在代码里
// ============================================

const modelConfigMap = {
  doubao: {
    label: '豆包',
    baseUrl: process.env.DOUBAO_BASE_URL || 'https://ark.cn-beijing.volces.com/api/v1',
    apiKey: process.env.DOUBAO_API_KEY,
    model: process.env.DOUBAO_MODEL || 'doubao-seed-2-1-turbo-260628',
    extraBody: { thinking: { type: 'disabled' } }, // 豆包 2.1 系：关闭思考链，回答直接出
  },
  deepseek: {
    label: 'DeepSeek',
    baseUrl: process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com/v1',
    apiKey: process.env.DEEPSEEK_API_KEY,
    model: process.env.DEEPSEEK_MODEL || 'deepseek-chat',
    extraBody: {},
  },
  qwen: {
    label: '通义千问',
    baseUrl: process.env.QWEN_BASE_URL || 'https://dashscope.aliyuncs.com/compatible-mode/v1',
    apiKey: process.env.QWEN_API_KEY || process.env.DASHSCOPE_API_KEY,
    model: process.env.QWEN_MODEL || 'qwen-plus',
    extraBody: {},
  },
  kimi: {
    label: 'Kimi',
    baseUrl: process.env.KIMI_BASE_URL || 'https://api.moonshot.cn/v1',
    apiKey: process.env.KIMI_API_KEY || process.env.MOONSHOT_API_KEY,
    model: process.env.KIMI_MODEL || 'moonshot-v1-8k',
    extraBody: {},
  },
};

// 风格倾向：可选值与前端下拉/按钮一一对应
const styleGuide = {
  none: '不限风格，按常规取名即可。',
  guofeng: '国风方向：多用诗词典故、典雅吉祥的汉字，音韵舒缓，寓意美好。',
  modern: '现代简约方向：名字简洁清爽、现代感强，避免生僻字与堆砌。',
  english: '英文名字方向：给出合适的英文名字，并附上发音与寓意解释。',
};

module.exports = { modelConfigMap, styleGuide };
