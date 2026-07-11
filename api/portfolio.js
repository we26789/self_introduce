// Vercel Serverless Function - 读取/保存作品集数据
// 数据存储在 Gitee 仓库的 JSON 文件中

const GITEE_TOKEN = process.env.GITEE_TOKEN // Gitee 私人令牌
const GITEE_REPO = 'chen-ganwei/portfolio-data' // 存数据的仓库
const DATA_FILE = 'data.json'

// 从 Gitee 读取数据
async function getData() {
  const url = `https://gitee.com/api/v5/repos/${GITEE_REPO}/contents/${DATA_FILE}`
  const res = await fetch(url, {
    headers: { 'Authorization': `Bearer ${GITEE_TOKEN}` }
  })

  if (res.status === 404) {
    // 文件不存在，返回 null
    return null
  }

  if (!res.ok) {
    throw new Error(`Gitee API error: ${res.status}`)
  }

  const file = await res.json()
  const content = Buffer.from(file.content, 'base64').toString('utf-8')
  return { data: JSON.parse(content), sha: file.sha }
}

// 保存数据到 Gitee
async function saveData(newData, sha = null) {
  const content = JSON.stringify(newData, null, 2)
  const encodedContent = Buffer.from(content, 'utf-8').toString('base64')

  const body = {
    access_token: GITEE_TOKEN,
    content: encodedContent,
    message: `更新作品集数据 ${new Date().toISOString()}`,
    branch: 'main',
  }

  if (sha) {
    body.sha = sha // 更新已有文件需要 sha
  }

  const url = `https://gitee.com/api/v5/repos/${GITEE_REPO}/contents/${DATA_FILE}`
  const res = await fetch(url, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`保存失败: ${err}`)
  }

  return await res.json()
}

export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  try {
    if (req.method === 'GET') {
      // 读取数据
      const result = await getData()
      if (!result) {
        return res.status(404).json({ error: '数据文件不存在' })
      }
      return res.status(200).json(result.data)
    }

    if (req.method === 'POST') {
      // 保存数据
      const existing = await getData()
      const sha = existing?.sha || null
      await saveData(req.body, sha)
      return res.status(200).json({ success: true })
    }

    return res.status(405).json({ error: 'Method not allowed' })
  } catch (error) {
    console.error('API Error:', error)
    return res.status(500).json({ error: error.message })
  }
}
