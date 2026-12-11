// ============================================
// api/models.js — 返回可用模型列表及密钥是否已配置
// ============================================
require('dotenv').config();
const { modelConfigMap } = require('./_config');

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const models = Object.entries(modelConfigMap).map(([id, cfg]) => ({
    id,
    label: cfg.label,
    model: cfg.model,
    configured: Boolean(cfg.apiKey),
  }));
  res.status(200).json({ models });
};
