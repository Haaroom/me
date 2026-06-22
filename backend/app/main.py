from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import aiosqlite
import datetime

app = FastAPI(title="Haaroon Portfolio API")

# Setup CORS for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For production, set this to the Vercel domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DB_FILE = "portfolio.db"

class ContactMessage(BaseModel):
    name: str
    email: str
    message: str

@app.on_event("startup")
async def startup():
    async with aiosqlite.connect(DB_FILE) as db:
        await db.execute('''
            CREATE TABLE IF NOT EXISTS messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                message TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')
        await db.commit()

@app.post("/api/contact")
async def handle_contact(message: ContactMessage):
    try:
        async with aiosqlite.connect(DB_FILE) as db:
            await db.execute(
                "INSERT INTO messages (name, email, message, created_at) VALUES (?, ?, ?, ?)",
                (message.name, message.email, message.message, datetime.datetime.now())
            )
            await db.commit()
        return {"status": "success", "message": "Message saved successfully"}
    except Exception:
        raise HTTPException(status_code=500, detail="Internal Server Error")

@app.get("/api/system/metrics")
async def get_system_metrics():
    # Return mock system metrics for the AI Command Center
    return {
        "cpuUsage": 45.2,
        "memoryUsage": 62.8,
        "activeAgents": 3,
        "tokensProcessed": 125430,
        "latencyMs": 115
    }

@app.get("/api/github/stats")
async def get_github_stats():
    # Mock GitHub stats
    return {
        "totalCommits": 1243,
        "repositories": 45,
        "stars": 128,
        "streak": 14,
        "languages": {"Python": 65, "TypeScript": 25, "HTML/CSS": 10}
    }
