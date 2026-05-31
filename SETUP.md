Install:
npm i -E react@18.3.1 react-dom@18.3.1
rd /s /q node_modules
del package-lock.json
npm install

run:
rpm dev run

http://localhost:3000/api/notifications
http://localhost:3000/api/weather
http://localhost:3000/api/chat

# AI Chat API

### POST `/api/chat` 端口设置的8100，你服务端能调就行

**Purpose:** Processes natural language queries about traffic events using LLM+RAG

**Request Body:**
\`\`\`json
{
  "message": "Were there any accidents today?",
  "history": [
    {
      "role": "user",
      "content": "Previous message",
      "timestamp": "2024-01-15T10:30:00Z"
    }
  ],
  "events": [
    {
      "id": "e1",
      "type": "accident",
      "timestamp": "2024-01-15T09:00:00Z",
      "location": "Highway 7 & County Road 12",
      "description": "Event description"
    }
  ]
}
\`\`\`

**Backend Integration:**
Forwards request to: `{PYTHON_BACKEND_URL}/api/chat`

前两个的用法就直接看python文件吧