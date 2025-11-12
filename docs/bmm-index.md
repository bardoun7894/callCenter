# Ornina AI Call Center - Documentation Index

**Project:** Ornina AI Call Center
**Status:** 70% Complete | MVP: 1 Week Away
**Last Updated:** 2025-11-12
**Architecture:** Multi-Part (Next.js Frontend + FastAPI Backend)

---

## 🎯 Quick Start

### I'm New to the Project
Start here → **[00-START-HERE.md](./00-START-HERE.md)** (5 min read)
- Project status and timeline
- What's working vs. what's broken
- Next steps and priorities

### I Need to Deploy
Go to → **[DEPLOYMENT_QUICK_START.md](./DEPLOYMENT_QUICK_START.md)** (15 min)
- Docker setup
- Environment configuration
- Quick start commands

### I'm Implementing Features
Read → **[CALLCENTER_IMPLEMENTATION_GUIDE.md](./CALLCENTER_IMPLEMENTATION_GUIDE.md)** (20 min)
- Multi-assistant integration
- Persona switching
- Testing procedures

---

## 📊 Project Overview

### What is This?

**Ornina AI Call Center** is an AI-powered, audio-only customer service automation system featuring:

✨ **Core Features:**
- 24/7 Arabic language support (Syrian dialect)
- 3 specialized AI personas (Reception, Sales, Complaints)
- Real-time sentiment-based routing
- CRM integration with ticket management
- LiveKit WebRTC audio streaming
- Progressive Web App (PWA) support

🏗️ **Architecture:**
- **Frontend:** Next.js 14 + React 18 + TypeScript
- **Backend:** FastAPI (Python 3.10+) + LiveKit Agents
- **AI:** OpenAI GPT-4 Turbo + Whisper STT + TTS
- **Database:** PostgreSQL (SQLAlchemy ORM)
- **Caching:** Redis
- **Deployment:** Docker + Docker Compose

📈 **Current Status:**
- **Overall:** 70% complete
- **Infrastructure:** 95% ready
- **Core Features:** Built but sentiment routing not integrated (40%)
- **Timeline:** MVP in 1 week, Production in 3 weeks

---

## 📁 Project Structure

```
CallCenterApp/
├── callCenter/          # Backend (FastAPI + LiveKit Agent)
├── frontend/            # Frontend (Next.js React App)
├── docs/                # Documentation (you are here)
├── scripts/             # Utility scripts
└── docker-compose.yml   # Orchestration
```

**Details:** [Source Tree Analysis](./source-tree-analysis.md)

---

## 📚 Documentation Library

### 🎯 Getting Started (Start Here!)

| Document | Purpose | Time | For |
|----------|---------|------|-----|
| **[00-START-HERE.md](./00-START-HERE.md)** | Project overview, status, next steps | 5 min | Everyone |
| **[README.md](../README.md)** | Quick start guide, setup instructions | 10 min | Developers |
| **[DEPLOYMENT_QUICK_START.md](./DEPLOYMENT_QUICK_START.md)** | Deploy to production/staging | 15 min | DevOps |

---

### 📋 Product & Requirements

| Document | Purpose | Time | For |
|----------|---------|------|-----|
| **[PRD.md](./PRD.md)** | Complete Product Requirements | 20 min | Product, Engineering |
| **[CALLCENTER_CONFIGURATION_ANALYSIS.md](./CALLCENTER_CONFIGURATION_ANALYSIS.md)** | Configuration deep-dive | 15 min | Engineering |

---

### 🛠️ Technical Documentation

#### Architecture & Design

| Document | Purpose | Time | For |
|----------|---------|------|-----|
| **[technology-stack.md](./technology-stack.md)** ✨ | Tech stack analysis | 15 min | Architects, Developers |
| **[source-tree-analysis.md](./source-tree-analysis.md)** ✨ | Directory structure guide | 10 min | Developers |
| **[api-contracts-backend.md](./api-contracts-backend.md)** ✨ | Backend API reference | 20 min | Frontend, API consumers |

#### Implementation Guides

| Document | Purpose | Time | For |
|----------|---------|------|-----|
| **[CALLCENTER_IMPLEMENTATION_GUIDE.md](./CALLCENTER_IMPLEMENTATION_GUIDE.md)** | How to implement features | 20 min | Developers |

---

### 🔧 LiveKit Integration

| Document | Purpose | Time | For |
|----------|---------|------|-----|
| **[LIVEKIT_INDEX.md](./LIVEKIT_INDEX.md)** | LiveKit documentation index | 5 min | Developers |
| **[LIVEKIT_TROUBLESHOOTING.md](./LIVEKIT_TROUBLESHOOTING.md)** | Detailed troubleshooting | 15 min | DevOps, Developers |
| **[LIVEKIT_QUICK_FIX.md](./LIVEKIT_QUICK_FIX.md)** | Quick fixes for common issues | 5 min | Developers |
| **[LIVEKIT_FIX_SUMMARY.md](./LIVEKIT_FIX_SUMMARY.md)** | Summary of fixes applied | 5 min | Reference |

---

### 📱 PWA (Progressive Web App)

| Document | Purpose | Time | For |
|----------|---------|------|-----|
| **[PWA_SETUP.md](./PWA_SETUP.md)** | PWA configuration & setup | 10 min | Frontend Developers |

---

### 📊 Project Analysis (Generated)

| Document | Purpose | Generated | Status |
|----------|---------|-----------|--------|
| **[project-scan-report.json](./project-scan-report.json)** | Workflow state & findings | 2025-11-12 | ✅ |
| **[technology-stack.md](./technology-stack.md)** | Tech stack deep-dive | 2025-11-12 | ✅ |
| **[api-contracts-backend.md](./api-contracts-backend.md)** | API endpoint documentation | 2025-11-12 | ✅ |
| **[source-tree-analysis.md](./source-tree-analysis.md)** | Source tree with annotations | 2025-11-12 | ✅ |
| **[bmm-index.md](./bmm-index.md)** | This master index | 2025-11-12 | ✅ |

---

## 🔍 Quick Reference

### Technology Stack

**Frontend:**
- Next.js 14.0.4 (React 18.2.0)
- TypeScript 5.3.3
- Tailwind CSS 3.4.0
- LiveKit Client 2.0.0
- Framer Motion 12.23.24

**Backend:**
- Python 3.10+
- FastAPI 0.104.1
- Uvicorn 0.24.0
- LiveKit Agents 1.0
- SQLAlchemy 2.0.23
- Pydantic 2.5.0

**AI & NLP:**
- OpenAI GPT-4 Turbo
- OpenAI Whisper (STT)
- OpenAI TTS / ElevenLabs
- TextBlob (Sentiment Analysis)

**Infrastructure:**
- LiveKit (WebRTC media server)
- PostgreSQL (database)
- Redis (caching)
- Docker + Docker Compose

**Details:** [technology-stack.md](./technology-stack.md)

---

### API Endpoints Summary

**Core Endpoints:**
```
Health:
  GET  /health

Calls:
  POST /api/calls              # Create call
  GET  /api/calls              # List calls
  GET  /api/calls/{id}         # Get call details
  POST /api/calls/{id}/status  # Update status
  POST /api/calls/{id}/route   # Route to department
  POST /api/calls/{id}/end     # End call

Tickets:
  POST /api/tickets            # Create ticket
  GET  /api/tickets            # List tickets

LiveKit:
  POST /api/room/token         # Generate token
  POST /api/room/create        # Create room
  GET  /api/room/{name}/participants  # List participants
```

**Full Reference:** [api-contracts-backend.md](./api-contracts-backend.md)

---

### Entry Points

**Backend:**
- API Server: `callCenter/main.py` (port 8000)
- Agent Worker: `callCenter/call_center_agent.py`

**Frontend:**
- Dev Server: `npm run dev` (port 3000)
- Main Interface: `/callcenter/call-with-audio`
- Agent Dashboard: `/callcenter/agent-dashboard`
- CRM Dashboard: `/callcenter/crm-dashboard`

**Details:** [source-tree-analysis.md](./source-tree-analysis.md#entry-points)

---

## 🚀 Common Tasks

### Start Development Environment

```bash
# Option 1: Docker (Recommended)
docker-compose up

# Option 2: Manual
# Terminal 1: Backend
cd callCenter
python main.py

# Terminal 2: Agent Worker
cd callCenter
python call_center_agent.py

# Terminal 3: Frontend
cd frontend
npm run dev
```

**Guide:** [README.md](../README.md#quick-start)

---

### Run Tests

```bash
# Backend tests
cd callCenter
pytest

# Frontend tests
cd frontend
npm test
```

**Note:** Test coverage < 20% (needs improvement)

---

### Deploy to Production

```bash
# Build and deploy
docker-compose -f docker-compose.prod.yml up -d

# View logs
docker-compose -f docker-compose.prod.yml logs -f
```

**Guide:** [DEPLOYMENT_QUICK_START.md](./DEPLOYMENT_QUICK_START.md)

---

### Troubleshoot LiveKit

```bash
# Run diagnostic script
./scripts/diagnose-livekit.sh

# Check credentials
echo $LIVEKIT_URL
echo $LIVEKIT_API_KEY
```

**Guide:** [LIVEKIT_TROUBLESHOOTING.md](./LIVEKIT_TROUBLESHOOTING.md)

---

## 🎭 AI Personas

**1. Ahmed (Reception)**
- **Role:** First point of contact
- **Tasks:** Greet, understand intent, route
- **Tone:** Professional, friendly
- **Prompt:** [reception.py](../callCenter/prompts/reception.py)

**2. Sarah (Sales)**
- **Role:** Product/service promotion
- **Tasks:** Present offerings, close sales
- **Tone:** Enthusiastic, persuasive
- **Prompt:** [sales.py](../callCenter/prompts/sales.py)

**3. Mohammed (Complaints)**
- **Role:** Issue resolution
- **Tasks:** Listen, solve problems, create tickets
- **Tone:** Calm, empathetic
- **Prompt:** [complaints.py](../callCenter/prompts/complaints.py)

**Manager:** [openai_personas.py](../callCenter/openai_personas.py)

---

## ⚠️ Known Issues & Gaps

### Critical (Must Fix for MVP)

**1. Sentiment-Based Routing Not Integrated** 🔴
- **Impact:** Core feature not working
- **Files:** `conversation_analyzer.py`, `call_center_agent.py`
- **Effort:** 6-8 hours
- **Priority:** P0

**2. Low Test Coverage** 🟡
- **Current:** < 20%
- **Target:** > 60%
- **Effort:** 10-12 hours
- **Priority:** P1

### Minor Issues

- Analytics pipeline not collecting data
- Call recording not persisting
- ElevenLabs TTS not activated

**Details:** [00-START-HERE.md](./00-START-HERE.md#-the-critical-issue)

---

## 📖 Learning Paths

### For New Developers

1. Read [00-START-HERE.md](./00-START-HERE.md) (5 min)
2. Review [technology-stack.md](./technology-stack.md) (15 min)
3. Explore [source-tree-analysis.md](./source-tree-analysis.md) (10 min)
4. Follow [README.md](../README.md) setup (30 min)
5. Read [CALLCENTER_IMPLEMENTATION_GUIDE.md](./CALLCENTER_IMPLEMENTATION_GUIDE.md) (20 min)

**Total Time:** ~1.5 hours to full understanding

---

### For DevOps Engineers

1. Read [DEPLOYMENT_QUICK_START.md](./DEPLOYMENT_QUICK_START.md) (15 min)
2. Review Docker files and [README.md](../README.md#deployment) (15 min)
3. Check [LIVEKIT_TROUBLESHOOTING.md](./LIVEKIT_TROUBLESHOOTING.md) (15 min)

**Total Time:** ~45 minutes to deployment-ready

---

### For Product Managers

1. Read [00-START-HERE.md](./00-START-HERE.md) (5 min)
2. Review [PRD.md](./PRD.md) (20 min)
3. Check current status in [00-START-HERE.md](./00-START-HERE.md#-the-situation) (5 min)

**Total Time:** ~30 minutes to full context

---

## 🔗 External Resources

### APIs & Services

- **OpenAI:** https://platform.openai.com/docs
- **LiveKit:** https://docs.livekit.io
- **ElevenLabs:** https://elevenlabs.io/docs
- **FastAPI:** https://fastapi.tiangolo.com
- **Next.js:** https://nextjs.org/docs

### Tools & Frameworks

- **Pydantic:** https://docs.pydantic.dev
- **Tailwind CSS:** https://tailwindcss.com/docs
- **React:** https://react.dev
- **Docker:** https://docs.docker.com

---

## 🤝 Support & Contact

**Project Team:**
- **Company:** Ornina AI & Digital Solutions
- **Address:** Syria - Damascus - Al Mezzeh
- **Phone:** +963-11-3349028
- **Social:** @ornina.official

**For Issues:**
1. Check relevant documentation above
2. Review [LIVEKIT_TROUBLESHOOTING.md](./LIVEKIT_TROUBLESHOOTING.md)
3. Contact team via phone

---

## 📝 Documentation Notes

### Generated Documents

This documentation scan was performed on **2025-11-12** using the **BMad Method document-project workflow** with **deep scan** level.

**What Was Generated:**
- ✅ Technology stack analysis
- ✅ API contracts documentation
- ✅ Source tree with annotations
- ✅ Master index (this document)

**What Already Existed:**
- ✅ Product requirements (PRD)
- ✅ Implementation guide
- ✅ Deployment guide
- ✅ LiveKit troubleshooting
- ✅ PWA setup

### Future Documentation Needs

- ⏳ Component inventory (frontend)
- ⏳ Data models reference
- ⏳ Development workflow guide
- ⏳ Contribution guidelines
- ⏳ Architecture decision records

---

## 🎯 Next Steps

### For Immediate Development

1. **Fix Sentiment Routing** (6-8 hours)
   - Wire `conversation_analyzer.py` into agent loop
   - Implement persona switching triggers
   - Test with manual scenarios

2. **Build Analytics Pipeline** (8-10 hours)
   - Collect call metrics
   - Populate dashboards
   - Create aggregation jobs

3. **Increase Test Coverage** (10-12 hours)
   - Unit tests for sentiment analysis
   - E2E tests for routing
   - Load testing (10+ concurrent calls)

### For Documentation

- Generate component inventory for frontend
- Create data models reference guide
- Document development workflow
- Add contribution guidelines

---

**Last Updated:** 2025-11-12
**Documentation Version:** 1.0
**Project Status:** 70% Complete → MVP 1 Week Away

---

🚀 **Ready to get started? Begin with [00-START-HERE.md](./00-START-HERE.md)**
