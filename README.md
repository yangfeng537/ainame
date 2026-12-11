# AI 起名平台（练习三）

输入起名需求，AI 流式生成 3 组名字方案及寓意解释；支持多模型切换、风格选择、历史记录留存。

## 功能

- **流式输出**：调用上游大模型 SSE 接口，结果一个字一个字实时显示。
- **多模型切换**：一套共用代码，`api/_config.js` 中的 `modelConfigMap` 集中配置：
  - 豆包（doubao）
  - DeepSeek（deepseek）
  - 通义千问（qwen）
  - Kimi（kimi）
- **风格倾向**：不限 / 国风 / 现代简约 / 英文名字，影响提示词方向。
- **历史留存**：每次生成的需求、结果、模型、风格写入 Supabase，右侧可查看最近 20 条，支持按模型筛选、一键刷新。
- **界面**：紫蓝渐变 + 玻璃拟态卡片，双栏布局，移动端自适应；含需求字数统计、清空结果、结果头部模型/风格标签、复制结果与操作提示。

## 目录结构

```
api/
  _config.js    模型配置表与风格指引（公共模块）
  name.js       POST /api/name   流式起名 + 写历史
  history.js    GET  /api/history 读取最近历史
  models.js     GET  /api/models 模型列表与密钥配置状态
index.html      前端页面（表单 + 结果 + 历史）
supabase/schema.sql  建表 SQL（在 Supabase SQL Editor 执行一次）
```

## 环境变量（在 Vercel → Project → Settings → Environment Variables 配置）

| 变量名 | 说明 | 是否必需 |
| --- | --- | --- |
| `SUPABASE_URL` | Supabase 项目 URL | 必需 |
| `SUPABASE_ANON_KEY` | Supabase anon key | 必需 |
| `DOUBAO_API_KEY` | 豆包（火山方舟）密钥 | 用豆包时必需 |
| `DEEPSEEK_API_KEY` | DeepSeek 密钥 | 用 DeepSeek 时必需 |
| `QWEN_API_KEY`（或 `DASHSCOPE_API_KEY`） | 通义千问密钥 | 用通义时必需 |
| `KIMI_API_KEY`（或 `MOONSHOT_API_KEY`） | Kimi 密钥 | 用 Kimi 时必需 |

可选覆盖：`DOUBAO_BASE_URL / DOUBAO_MODEL`、`DEEPSEEK_BASE_URL / DEEPSEEK_MODEL`、
`QWEN_BASE_URL / QWEN_MODEL`、`KIMI_BASE_URL / KIMI_MODEL`。

> 未配置密钥的模型会在下拉中标注“未配置密钥”，调用时返回友好提示，不影响其他模型使用。

## 部署

1. 先在 Supabase 执行 `supabase/schema.sql` 建好 `name_history` 表。
2. 把环境变量填入 Vercel 项目。
3. 推送代码到 GitHub，Vercel 自动构建部署。

## 本地开发

```bash
npm install
# 方式一：vercel dev（推荐，走 Vercel 运行时）
npm run dev
```
