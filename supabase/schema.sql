-- ============================================
-- 练习三 AI 起名平台 · Supabase 建表 SQL
-- 在 Supabase 控制台 → SQL Editor 中执行一次即可（可重复执行，已用 if not exists）
-- 表：name_history 保存每次起名的需求、结果、所用模型、风格与时间
-- ============================================

create table if not exists public.name_history (
  id               bigint generated always as identity primary key,
  user_requirement text not null,          -- 起名需求
  name_result      text not null,          -- AI 生成的名字方案与寓意
  model_name       text not null,          -- 使用的模型 ID（doubao/deepseek/qwen/kimi）
  style            text not null default 'none', -- 风格倾向：none/guofeng/modern/english
  created_at       timestamptz not null default now()
);

-- 按作业教学场景放开匿名读写（前端与服务端均使用 anon key）
alter table public.name_history enable row level security;

drop policy if exists "anon read name_history" on public.name_history;
create policy "anon read name_history" on public.name_history
  for select using (true);

drop policy if exists "anon insert name_history" on public.name_history;
create policy "anon insert name_history" on public.name_history
  for insert with check (true);
