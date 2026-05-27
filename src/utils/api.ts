const API_URL = 'https://api.deepseek.com/chat/completions';

export async function breakdownTask(prompt: string): Promise<string[]> {
  const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY;
  if (!apiKey || apiKey === 'sk-your-api-key-here') {
    throw new Error('请先在 .env 文件中配置 VITE_DEEPSEEK_API_KEY');
  }

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages: [
        {
          role: 'system',
          content: '你是一个任务拆解助手。用户会给你一个任务描述，你需要将其拆解为 3-7 个具体可执行的子任务。只返回一个 JSON 字符串数组，不要包含任何其他文字。示例格式: ["子任务1", "子任务2", "子任务3"]',
        },
        {
          role: 'user',
          content: `请将以下任务拆解为子任务：${prompt}`,
        },
      ],
      temperature: 0.7,
      max_tokens: 1024,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error((err as { error?: { message?: string } })?.error?.message || `API 请求失败 (${response.status})`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error('API 返回内容为空');
  }

  // Parse the JSON array from the response
  const cleaned = content.trim().replace(/```(?:json)?/g, '').trim();
  const tasks: unknown = JSON.parse(cleaned);

  if (!Array.isArray(tasks) || !tasks.every((t): t is string => typeof t === 'string')) {
    throw new Error('API 返回格式异常，应为字符串数组');
  }

  return tasks;
}
