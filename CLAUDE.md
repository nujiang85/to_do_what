# CLAUDE.md

此文件为 Claude Code (claude.ai/code) 在此仓库中工作时提供指导。

## 常用命令

```bash
npm run dev       # 启动开发服务器（Vite HMR）
npm run build     # TypeScript 检查 + 生产构建 → dist/
npm run preview   # 本地预览生产构建
```

## 架构

**技术栈：** React 19 + TypeScript 5.9 + Vite 7，除 React 外无额外运行时依赖。

**状态管理：** 单一 `TodoContext`（`src/context/TodoContext.tsx`）持有全部应用状态。组件通过 `useTodo()` hook 访问，不做 prop 逐层传递。上下文暴露 `todos`、`filter`、派生计数、`filteredTodos`（已预排序）以及操作方法（`addTodo`、`addTodos`、`toggleTodo`、`deleteTodo`、`setFilter`）。

**localStorage：** 待办数据以键 `'ink_todos'` 持久化。上下文在挂载时惰性加载，通过 `useEffect` 在 `todos` 每次变化时自动保存。序列化使用 `JSON.stringify`/`parse`，带 try/catch 降级保护。

**AI 拆解：** `src/utils/api.ts` — `breakdownTask(prompt)` 从前端直接调用 DeepSeek chat completions API。API Key 通过 `import.meta.env.VITE_DEEPSEEK_API_KEY` 获取（在 `.env` 文件中配置）。模型被要求返回纯 JSON 字符串数组，函数会剥离 markdown 代码块标记、解析 JSON 并校验数组格式。

**CSS 策略：** 分两层：
1. `src/index.css`（全局）— CSS 自定义属性（`--ink`、`--ink-light`、`--red-seal` 等）、Google Fonts 导入、body 纸纹背景（通过 `::before`/`::after` 伪元素实现纤维纹理和墨点装饰）。
2. CSS Modules（`*.module.css`）— 每个组件一个，样式隔离。所有水墨风格均使用 `index.css` 中定义的 CSS 变量，修改调色板只需改 `:root`。

**组件树：**
```
App → TodoProvider
  ├── Header          （静态组件）
  ├── StatsBar        （从上下文读取 pendingCount/doneCount）
  ├── TaskInput       （本地输入状态 + AI 拆解触发）
  ├── FilterTabs      （从上下文读写 filter）
  ├── TaskList        （读取 filteredTodos，渲染 EmptyState 或 TaskItem 列表）
  │   ├── EmptyState  （纯展示组件，接收 filter 属性）
  │   └── TaskItem    （React.memo 包裹，接收 todo + 回调函数）
  └── Footer          （静态组件）
```

**关键约定：**
- 任务 ID 由 `src/utils/helpers.ts` 中的 `generateId()` 生成（`Date.now().toString(36) + 随机数`）
- 时间戳通过同文件中的 `formatTime()` 格式化为 `MM/DD HH:mm`
- `Todo` 类型（`src/types/todo.ts`）包含 `createdAt: number` 和 `doneAt: number | null`
- 排序规则：未完成任务在前（按 `createdAt` 倒序），已完成任务在后（按 `doneAt` 倒序）
- AI 按钮标签为「策」，加载中显示「…」

## 其他 
每次在回答问题之前都喊我一声boy 

