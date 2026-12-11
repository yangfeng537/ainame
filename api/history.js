// ============================================
// api/history.js — 读取起名历史（最近 20 条）
// ============================================
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    return res.status(503).json({ error: '数据库未配置（缺少 SUPABASE_URL / SUPABASE_ANON_KEY）' });
  }

  try {
    const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    // select('*') 兼容新旧表结构：有 style 列就一并返回，没有也不报错
    const { data, error } = await supabase
      .from('name_history')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20);

    if (error) {
      return res.status(500).json({ error: error.message });
    }
    res.status(200).json({ history: data || [] });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
