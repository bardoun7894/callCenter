# Source Tree Analysis - Ornina AI Call Center

**Generated:** 2025-11-12
**Project Root:** `/var/www/CallCenterApp`
**Repository Type:** Multi-Part (Frontend + Backend)

---

## Overview

This document provides an annotated directory structure of the Ornina AI Call Center project, highlighting critical folders, entry points, and integration touchpoints.

---

## Complete Directory Structure

```
CallCenterApp/                          # Project root
│
├── 📁 callCenter/                       # BACKEND - FastAPI + LiveKit Agent
│   ├── 🎯 main.py                      # Entry point: Uvicorn server
│   ├── 🎯 api.py                       # Core REST API endpoints
│   ├── 🎯 call_center_agent.py         # LiveKit agent worker (separate process)
│   │
│   ├── 📂 Core Modules
│   ├── models.py                       # Pydantic data models (Call, Ticket, Agent, etc.)
│   ├── config.py                       # Configuration (services, programs, companies)
│   ├── call_router.py                  # IVR logic & routing engine
│   ├── crm_system.py                   # CRM functionality (tickets, customers)
│   ├── rules_engine.py                 # Business rules engine
│   ├── conversation_manager.py         # Conversation state management
│   ├── conversation_analyzer.py        # Sentiment analysis module
│   ├── conversation_api.py             # Conversation-specific endpoints
│   ├── livekit_manager.py              # LiveKit room management
│   ├── livekit_endpoints.py            # LiveKit API endpoints
│   ├── audio_handler.py                # Audio processing (STT/TTS)
│   ├── audio_orchestrator.py           # Audio pipeline orchestration
│   ├── openai_personas.py              # AI persona manager (3 personas)
│   │
│   ├── 📂 prompts/                     # AI persona prompts
│   │   ├── reception.py                # Reception assistant prompt
│   │   ├── sales.py                    # Sales assistant prompt
│   │   ├── complaints.py               # Complaints assistant prompt
│   │   └── routing_prompts.py          # Routing decision prompts
│   │
│   ├── 📂 utils/                       # Utility modules
│   │   └── call_utils.py               # Call-related helper functions
│   │
│   ├── 📂 database/                    # Database schemas & migrations
│   ├── 📂 audio/                       # Audio file storage
│   ├── 📂 logs/                        # Application logs
│   │
│   ├── 📂 Tests
│   ├── test_integration.py             # Integration tests
│   ├── test_simple.py                  # Simple unit tests
│   ├── test_conversation.py            # Conversation flow tests
│   ├── test_frontend_crm.py            # Frontend-CRM integration tests
│   │
│   ├── 📄 Configuration Files
│   ├── requirements.txt                # Python dependencies
│   ├── Dockerfile                      # Docker image definition
│   ├── supervisord.conf                # Process manager config (API + Agent)
│   ├── .env.example                    # Environment template
│   └── README.md                       # Backend documentation
│
├── 📁 frontend/                         # FRONTEND - Next.js React App
│   ├── 🎯 pages/                       # Next.js pages (routing)
│   │   ├── _app.tsx                    # App wrapper (global state)
│   │   ├── _document.tsx               # HTML document structure
│   │   ├── callcenter.tsx              # Call center landing page
│   │   ├── offline.tsx                 # PWA offline fallback
│   │   │
│   │   └── 📂 callcenter/              # Call center pages
│   │       ├── call-with-audio.tsx     # 🎯 Main call interface (audio-only)
│   │       ├── agent-dashboard.tsx     # Agent monitoring dashboard
│   │       ├── crm-dashboard.tsx       # CRM management interface
│   │       └── call.tsx                # Legacy call page
│   │
│   ├── 📂 components/                   # React components
│   │   ├── VideoCallInterface.tsx      # Audio call interface (misnamed, audio-only)
│   │   ├── ChatPanel.tsx               # Real-time transcript display
│   │   ├── ControlBar.tsx              # Call controls (mute, end, etc.)
│   │   ├── CallInfo.tsx                # Call metadata display
│   │   ├── ParticipantThumbnail.tsx    # Participant info display
│   │   ├── DeviceErrorBanner.tsx       # Device error handling
│   │   ├── InstallAlertBanner.tsx      # PWA install prompt
│   │   └── PWAInstallPrompt.tsx        # PWA install UI
│   │
│   ├── 📂 hooks/                        # Custom React hooks
│   │   └── useCallCenterAPI.ts         # 🔗 Backend API integration hook
│   │
│   ├── 📂 lib/                          # Utility libraries
│   │   ├── api.ts                      # 🔗 API client functions
│   │   └── livekit.ts                  # 🔗 LiveKit client setup
│   │
│   ├── 📂 styles/                       # CSS styles
│   │   └── globals.css                 # Global styles (Tailwind)
│   │
│   ├── 📂 public/                       # Static assets
│   │   ├── icons/                      # PWA icons
│   │   ├── manifest.json               # PWA manifest
│   │   └── sw.js                       # Service worker (auto-generated)
│   │
│   ├── 📄 Configuration Files
│   ├── package.json                    # Node dependencies
│   ├── tsconfig.json                   # TypeScript configuration
│   ├── next.config.js                  # Next.js + PWA configuration
│   ├── tailwind.config.js              # Tailwind CSS configuration
│   ├── postcss.config.js               # PostCSS configuration
│   ├── Dockerfile                      # Docker image definition
│   ├── .env.example                    # Environment template
│   └── README.md                       # Frontend documentation
│
├── 📁 docs/                             # 📚 Documentation
│   ├── 00-START-HERE.md                # Project overview & status
│   ├── PRD.md                          # Product Requirements Document
│   ├── CALLCENTER_IMPLEMENTATION_GUIDE.md  # Implementation guide
│   ├── CALLCENTER_CONFIGURATION_ANALYSIS.md # Configuration analysis
│   ├── DEPLOYMENT_QUICK_START.md       # Deployment guide
│   ├── LIVEKIT_INDEX.md                # LiveKit documentation index
│   ├── LIVEKIT_FIX_SUMMARY.md          # LiveKit fixes
│   ├── LIVEKIT_QUICK_FIX.md            # LiveKit troubleshooting
│   ├── LIVEKIT_TROUBLESHOOTING.md      # Detailed LiveKit guide
│   ├── PWA_SETUP.md                    # PWA setup guide
│   ├── technology-stack.md             # ✨ Generated: Tech stack
│   ├── api-contracts-backend.md        # ✨ Generated: API contracts
│   ├── source-tree-analysis.md         # ✨ This document
│   └── project-scan-report.json        # Workflow state file
│
├── 📁 scripts/                          # Utility scripts
│   ├── diagnose-livekit.sh             # LiveKit diagnostic tool
│   ├── generate-pwa-icons.sh           # PWA icon generator
│   ├── pwa-manager.sh                  # PWA management
│   └── verify-pwa.sh                   # PWA verification
│
├── 📁 .bmad/                            # BMad framework (AI agent workflows)
│   ├── bmm/                            # BMad Method Module
│   │   ├── agents/                     # Agent definitions
│   │   ├── workflows/                  # Workflow definitions
│   │   └── config.yaml                 # BMad configuration
│   └── core/                           # BMad core framework
│
├── 📁 .claude/                          # Claude Code configuration
│   ├── agents/                         # Custom agents
│   └── commands/                       # Custom commands
│
├── 📁 .cursor/                          # Cursor IDE configuration
│
├── 📄 Root Configuration Files
├── docker-compose.yml                  # Development orchestration
├── docker-compose.prod.yml             # Production orchestration
├── start-call-center.sh                # Quick start script (Linux/Mac)
├── start-call-center.bat               # Quick start script (Windows)
├── .env                                # Environment variables (not in git)
├── .env.example                        # Environment template
├── .env.production                     # Production environment
├── .gitignore                          # Git ignore rules
├── .cursorrules                        # Cursor IDE rules
└── README.md                           # 📖 Project README
```

---

## Critical Folders Explained

### Backend (`callCenter/`)

**Purpose:** Python FastAPI backend providing REST API + LiveKit agent worker

**Critical Files:**
- **`main.py`** - Application entry point, starts Uvicorn server on port 8000
- **`api.py`** - Core REST API: calls, tickets, health checks, WebSocket
- **`call_center_agent.py`** - LiveKit agent worker (runs as separate process)

**Key Modules:**
- **`models.py`** - Data models: Call, Ticket, Agent, CustomerProfile (78+ models total)
- **`call_router.py`** - IVR logic + routing engine (routes calls based on intent/sentiment)
- **`crm_system.py`** - Customer Relationship Management (tickets, profiles)
- **`conversation_analyzer.py`** - ⚠️ **CRITICAL GAP**: Sentiment analysis (exists but not integrated)
- **`openai_personas.py`** - Manages 3 AI personas (Reception, Sales, Complaints)

**Prompts Folder (`prompts/`):**
- Contains system prompts for each AI persona
- Supports Arabic & English
- Includes routing decision logic

**Architecture Pattern:** Microservices
- **Process 1:** FastAPI API server (port 8000)
- **Process 2:** LiveKit agent worker (connects to LiveKit server)
- Both processes communicate via database/Redis

---

### Frontend (`frontend/`)

**Purpose:** Next.js React application for call interactions and dashboards

**Critical Files:**
- **`pages/callcenter/call-with-audio.tsx`** - 🎯 Main call interface (entry point for users)
- **`pages/callcenter/agent-dashboard.tsx`** - Real-time agent monitoring
- **`pages/callcenter/crm-dashboard.tsx`** - CRM management interface

**Key Components:**
- **`VideoCallInterface.tsx`** - Audio call UI (misnamed, audio-only, no video)
- **`ChatPanel.tsx`** - Real-time transcript display
- **`ControlBar.tsx`** - Call controls (mute, unmute, end call)
- **`CallInfo.tsx`** - Displays call metadata (duration, status, department)

**Integration Layer (`hooks/` + `lib/`):**
- **`useCallCenterAPI.ts`** - Custom hook for backend API calls
- **`api.ts`** - API client functions (fetch wrappers)
- **`livekit.ts`** - LiveKit client setup and configuration

**Architecture Pattern:** Server-Side Rendered SPA
- Next.js handles routing + SSR
- React components for UI
- LiveKit SDK for audio streaming
- Tailwind CSS for styling

---

### Documentation (`docs/`)

**Purpose:** Comprehensive project documentation

**Existing Docs:**
- `00-START-HERE.md` - Project status: 70% complete, critical gap identified
- `PRD.md` - Full product requirements
- `CALLCENTER_IMPLEMENTATION_GUIDE.md` - Technical implementation steps
- `DEPLOYMENT_QUICK_START.md` - Quick deployment guide

**Generated Docs (this scan):**
- `technology-stack.md` - Tech stack analysis
- `api-contracts-backend.md` - API endpoint documentation
- `source-tree-analysis.md` - This document

---

## Integration Points

### 1. Frontend → Backend API

**File:** [`frontend/lib/api.ts`](../frontend/lib/api.ts)
**URL:** `http://localhost:8000` (development)
**Protocol:** HTTP REST + WebSocket

**Key Functions:**
```typescript
- fetchToken(roomName) → POST /api/room/token
- startCall(data) → POST /api/calls
- getCallStatus(callId) → GET /api/calls/{callId}
- endCall(callId) → POST /api/calls/{callId}/end
```

---

### 2. Frontend → LiveKit Server

**File:** [`frontend/lib/livekit.ts`](../frontend/lib/livekit.ts)
**Protocol:** WebRTC (audio streams)
**Auth:** JWT token from backend

**Flow:**
1. Frontend requests token from backend (`POST /api/room/token`)
2. Frontend connects to LiveKit with token
3. Audio streams established (bidirectional)

---

### 3. Backend Agent Worker → LiveKit Server

**File:** [`callCenter/call_center_agent.py`](../callCenter/call_center_agent.py)
**Protocol:** LiveKit Agent SDK
**Purpose:** AI agent joins rooms, handles voice interactions

**Components:**
- **STT:** OpenAI Whisper (speech-to-text)
- **LLM:** OpenAI GPT-4 Turbo (conversation)
- **TTS:** OpenAI TTS / ElevenLabs (text-to-speech)
- **VAD:** Silero VAD (voice activity detection)

---

### 4. Backend → External Services

**OpenAI API:**
- GPT-4 Turbo for conversations
- Whisper for speech-to-text
- TTS for voice synthesis

**ElevenLabs (optional):**
- High-quality Arabic voice synthesis

**PostgreSQL:**
- Call logs, transcripts, CRM data
- Managed via SQLAlchemy ORM

**Redis:**
- Session caching
- Real-time state management

---

## Entry Points

### Backend Entry Points

1. **API Server:**
   - **File:** `callCenter/main.py`
   - **Command:** `python main.py`
   - **Port:** 8000

2. **Agent Worker:**
   - **File:** `callCenter/call_center_agent.py`
   - **Command:** `python call_center_agent.py`
   - **Connects to:** LiveKit server

---

### Frontend Entry Points

1. **Development Server:**
   - **Command:** `npm run dev`
   - **Port:** 3000
   - **Entry:** `pages/_app.tsx` → `pages/callcenter.tsx`

2. **Main Call Interface:**
   - **URL:** `/callcenter/call-with-audio`
   - **File:** `pages/callcenter/call-with-audio.tsx`

3. **Agent Dashboard:**
   - **URL:** `/callcenter/agent-dashboard`
   - **File:** `pages/callcenter/agent-dashboard.tsx`

4. **CRM Dashboard:**
   - **URL:** `/callcenter/crm-dashboard`
   - **File:** `pages/callcenter/crm-dashboard.tsx`

---

## Development Workflow Files

### Docker Deployment

**Files:**
- `docker-compose.yml` - Development environment
- `docker-compose.prod.yml` - Production environment
- `callCenter/Dockerfile` - Backend image
- `frontend/Dockerfile` - Frontend image

**Services:**
```yaml
- frontend (Next.js) - Port 3000
- callcenter-api (FastAPI) - Port 8000
- callcenter-agent (Worker) - No exposed ports
- redis - Port 6379
```

---

### Environment Configuration

**Backend (`.env`):**
```bash
LIVEKIT_URL=wss://...
LIVEKIT_API_KEY=...
LIVEKIT_API_SECRET=...
OPENAI_API_KEY=...
DATABASE_URL=postgresql://...
REDIS_URL=redis://...
```

**Frontend (`.env.local`):**
```bash
NEXT_PUBLIC_LIVEKIT_URL=wss://...
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## Test Files

### Backend Tests
- `test_integration.py` - Integration tests (API + agent)
- `test_simple.py` - Unit tests
- `test_conversation.py` - Conversation flow tests
- `test_frontend_crm.py` - Frontend-CRM integration

**Coverage:** < 20% (needs improvement)

### Frontend Tests
- No test files found (⚠️ Testing gap)

---

## Deployment Scripts

**Linux/Mac:**
- `start-call-center.sh` - Starts both backend API + agent worker

**Windows:**
- `start-call-center.bat` - Same functionality for Windows

**Utility Scripts (`scripts/`):**
- `diagnose-livekit.sh` - LiveKit connection diagnostics
- `generate-pwa-icons.sh` - Generate PWA icons
- `pwa-manager.sh` - PWA management
- `verify-pwa.sh` - Verify PWA configuration

---

## Notable Patterns

### Microservices Architecture
- **API Server** (FastAPI) handles HTTP/WebSocket
- **Agent Worker** (LiveKit) handles audio/AI interactions
- Decoupled via LiveKit rooms (shared state)

### Event-Driven Design
- Calls trigger events (started, transferred, ended)
- Sentiment analysis triggers routing decisions
- CRM updates triggered by call events

### Multi-Persona System
- 3 specialized AI personas (Reception, Sales, Complaints)
- Persona switching via sentiment analysis
- Context preservation across transfers

---

## Critical Gaps (From Analysis)

1. **Sentiment Routing Not Integrated** (⚠️ HIGH PRIORITY)
   - `conversation_analyzer.py` exists but not called
   - Persona switching logic written but not triggered
   - Estimated fix: 6-8 hours

2. **Test Coverage** (< 20%)
   - Need integration tests for sentiment routing
   - Need E2E tests for full call flow
   - No frontend tests

3. **Documentation Gaps (Addressed by this scan)**
   - ✅ API contracts generated
   - ✅ Tech stack documented
   - ✅ Source tree analyzed

---

## Summary

**Ornina AI Call Center** is structured as a **multi-part microservices architecture** with:
- ✅ Well-organized codebase (clean separation of concerns)
- ✅ Comprehensive infrastructure (Docker, PWA, CI/CD ready)
- ⚠️ One critical integration gap (sentiment routing)
- ✅ Extensive documentation (10+ docs)

**Next Steps:**
1. Integrate sentiment-based routing (Priority 1)
2. Add comprehensive testing (Priority 2)
3. Complete remaining architecture docs (this workflow)

---

**Document Generated:** 2025-11-12
**Scan Level:** Deep
**Next:** [Development Guide](./development-guide.md)
