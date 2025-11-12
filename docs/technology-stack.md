# Technology Stack - Ornina AI Call Center

**Generated:** 2025-11-12
**Project:** Ornina AI Call Center
**Architecture:** Multi-Part (Frontend + Backend)

---

## Overview

The Ornina AI Call Center is built as a **microservices architecture** with two main components:
- **Frontend** (Next.js) - User interface for call interactions and dashboards
- **Backend** (FastAPI) - API server + LiveKit agent worker

---

## Frontend Technology Stack

### Core Framework
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **Next.js** | 14.0.4 | React framework | SSR/SSG support, routing, API routes, production optimization |
| **React** | 18.2.0 | UI library | Component-based architecture, hooks, concurrent features |
| **TypeScript** | 5.3.3 | Type safety | Enhanced developer experience, compile-time error detection |

### Real-Time Communication
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **LiveKit Client** | 2.0.0 | WebRTC client | Audio streaming, room management, participant handling |
| **@livekit/components-react** | 2.0.0 | React components | Pre-built UI components for LiveKit integration |
| **livekit-server-sdk** | 2.14.0 | Server-side SDK | Token generation, room management |

### UI & Styling
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **Tailwind CSS** | 3.4.0 | Utility-first CSS | Rapid UI development, consistent design system |
| **Framer Motion** | 12.23.24 | Animation library | Smooth transitions, gesture animations, UI polish |
| **PostCSS** | 8.4.32 | CSS processing | Tailwind processing, autoprefixer |
| **Autoprefixer** | 10.4.16 | CSS vendor prefixes | Cross-browser compatibility |

### Progressive Web App (PWA)
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **next-pwa** | 5.6.0 | PWA plugin | Offline support, installable app, service workers |

### Build Configuration
- **Output Mode:** Standalone (optimized for Docker deployment)
- **SWC Minification:** Enabled (faster builds)
- **React Strict Mode:** Enabled (development best practices)
- **TypeScript Target:** ES2020
- **Module System:** ESNext with Node resolution

### Architecture Pattern
**Pattern:** Component-based SPA with Server-Side Rendering (SSR)
- Page-based routing via Next.js
- React hooks for state management
- Custom hooks for API integration ([useCallCenterAPI.ts](frontend/hooks/useCallCenterAPI.ts))
- LiveKit components for audio streaming

---

## Backend Technology Stack

### Core Framework
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **FastAPI** | 0.104.1 | Web framework | High performance, async support, automatic API docs, type hints |
| **Uvicorn** | 0.24.0 | ASGI server | Production-grade async server with WebSocket support |
| **Python** | 3.10+ | Programming language | Modern Python features, async/await, type hints |

### Data Validation & Models
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **Pydantic** | 2.5.0 | Data validation | Type-safe models, automatic validation, OpenAPI schema generation |
| **python-multipart** | 0.0.6 | File uploads | Form data and file upload handling |

### Database & Persistence
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **SQLAlchemy** | 2.0.23 | ORM | Database abstraction, relationship management, migrations |
| **psycopg2-binary** | 2.9.9 | PostgreSQL driver | Production-ready PostgreSQL adapter |

### Real-Time Communication & AI
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **LiveKit Agents** | 1.0 | AI agent framework | Voice assistant orchestration, STT/TTS pipeline |
| **livekit-plugins-openai** | Latest | OpenAI integration | GPT-4 for conversations, Whisper for STT |
| **livekit-plugins-silero** | Latest | VAD | Voice activity detection for turn-taking |
| **livekit-agents[tavus]** | ~1.0 | Tavus integration | Extended LiveKit features |
| **WebSockets** | 12.0 | WebSocket support | Real-time bidirectional communication |

### Natural Language Processing
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **TextBlob** | 0.17.1 | Sentiment analysis | Simple, effective sentiment classification for routing decisions |

### Utilities & Environment
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **python-dotenv** | 1.0.0 | Environment variables | Configuration management, secrets handling |
| **pytz** | 2023.3 | Timezone support | Datetime handling across timezones |

### Testing & Development
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **pytest** | 7.4.3 | Testing framework | Unit and integration testing |
| **httpx** | 0.25.2 | HTTP client | Testing FastAPI endpoints, async requests |

### Architecture Pattern
**Pattern:** Microservices with Event-Driven Architecture
- **API Layer:** FastAPI REST endpoints + WebSocket
- **Agent Layer:** LiveKit agent worker (separate process)
- **Routing Logic:** Intent-based + sentiment-driven routing
- **Persona System:** 3 specialized AI personas (Reception, Sales, Complaints)
- **State Management:** Conversation manager with Redis caching
- **Event System:** Async event handlers for call state changes

---

## Integration Architecture

### Communication Flow
```
User Browser (Frontend)
    ↓ HTTPS
Frontend (Next.js) :3000
    ↓ REST API
Backend API (FastAPI) :8000
    ↓ Token Generation
LiveKit Server (Media)
    ↑↓ WebRTC (Audio)
Frontend + Agent Worker
```

### Key Integration Points

#### 1. Frontend ↔ Backend API
- **Protocol:** HTTP/HTTPS REST
- **Endpoints:**
  - `POST /api/token` - Generate LiveKit room token
  - `GET /api/calls` - List calls
  - `POST /api/calls/start` - Start new call
  - `WS /ws/updates` - Real-time call updates

#### 2. Frontend ↔ LiveKit Server
- **Protocol:** WebRTC (audio only)
- **Connection:** Via LiveKit client SDK
- **Auth:** JWT token from backend

#### 3. Backend Agent Worker ↔ LiveKit Server
- **Protocol:** WebRTC + LiveKit Agent protocol
- **Purpose:** AI agent joins rooms, handles voice interactions
- **Components:**
  - Speech-to-Text (OpenAI Whisper)
  - LLM (OpenAI GPT-4 Turbo)
  - Text-to-Speech (OpenAI TTS / ElevenLabs)
  - Voice Activity Detection (Silero VAD)

#### 4. Backend ↔ External Services
- **OpenAI API:** GPT-4 for conversations, Whisper for STT, TTS for voice synthesis
- **ElevenLabs:** Arabic voice synthesis (optional, higher quality)
- **PostgreSQL:** Data persistence (CRM, call logs, transcripts)
- **Redis:** Caching, session management

---

## Deployment Architecture

### Docker Services
```yaml
Services:
  - frontend (Next.js) - Port 3000
  - callcenter-api (FastAPI) - Port 8000
  - callcenter-agent (LiveKit Worker) - No exposed ports
  - redis - Port 6379 (internal)
  - postgres - Port 5432 (optional, can use external)
```

### Process Management
- **Frontend:** Next.js standalone server
- **Backend API:** Uvicorn ASGI server
- **Agent Worker:** Python process managed by supervisor or separate container
- **Load Balancing:** Nginx/Traefik (production)

### Scaling Strategy
- **Frontend:** Horizontal scaling (stateless)
- **Backend API:** Horizontal scaling (stateless)
- **Agent Worker:** Horizontal scaling (each worker handles multiple rooms)
- **Database:** Vertical scaling + read replicas
- **LiveKit:** Native clustering support

---

## Third-Party Services

### Required Services
| Service | Purpose | Cost Model |
|---------|---------|------------|
| **LiveKit Cloud/Self-hosted** | WebRTC media server | Per-minute usage or self-hosted |
| **OpenAI API** | LLM, STT, TTS | Token-based pricing |
| **PostgreSQL** | Database | Managed service or self-hosted |

### Optional Services
| Service | Purpose | Cost Model |
|---------|---------|------------|
| **ElevenLabs** | High-quality Arabic TTS | Character-based pricing |
| **Redis** | Caching | Managed service or self-hosted |

---

## Development Environment

### Prerequisites
- **Node.js:** 18+ (frontend)
- **Python:** 3.10+ (backend)
- **Docker & Docker Compose:** 20+ (deployment)
- **PostgreSQL:** 14+ (database)
- **LiveKit Server:** Self-hosted or cloud account

### Environment Variables

#### Frontend (.env.local)
```bash
NEXT_PUBLIC_LIVEKIT_URL=wss://your-livekit-server
NEXT_PUBLIC_API_URL=http://localhost:8000
```

#### Backend (.env)
```bash
# LiveKit Configuration
LIVEKIT_URL=wss://your-livekit-server
LIVEKIT_API_KEY=your_key
LIVEKIT_API_SECRET=your_secret

# OpenAI Configuration
OPENAI_API_KEY=your_key
OPENAI_MODEL=gpt-4-turbo-preview
TTS_VOICE=nova

# ElevenLabs (Optional)
ELEVENLABS_API_KEY=your_key
ELEVENLABS_VOICE_ID=arabic_voice_id

# Database
DATABASE_URL=postgresql://user:pass@localhost:5432/callcenter

# Redis
REDIS_URL=redis://localhost:6379

# App Configuration
MAX_CONCURRENT_CALLS=100
CALL_TIMEOUT=300
ENABLE_SENTIMENT_ANALYSIS=true
```

---

## Security Considerations

### Authentication & Authorization
- **Frontend:** JWT tokens from backend API
- **LiveKit:** Time-limited access tokens with room permissions
- **API:** Token-based authentication, rate limiting

### Data Protection
- **In Transit:** TLS 1.3 for all HTTP/WebSocket connections
- **At Rest:** AES-256 encryption for call recordings
- **PII:** Masking in logs, encrypted in database

### API Security
- **CORS:** Configured for specific origins
- **Rate Limiting:** 10 req/sec per token
- **Input Validation:** Pydantic models for all inputs
- **SQL Injection Prevention:** SQLAlchemy ORM

---

## Performance Characteristics

### Response Times (Target)
- **API Endpoints:** < 200ms (p95)
- **Speech Recognition:** < 2s from end of speech
- **LLM Response:** < 3s (STT + LLM + TTS)
- **Page Load:** < 2s (First Contentful Paint)

### Capacity
- **Concurrent Calls:** 100+ per instance
- **Database Connections:** Pool of 20
- **API Throughput:** 1000+ req/sec

---

## Monitoring & Observability

### Logging
- **Structured Logging:** JSON format
- **Log Levels:** INFO (production), DEBUG (development)
- **Log Storage:** Files + stdout (Docker)

### Health Checks
- **Frontend:** Next.js built-in health
- **Backend API:** `/health` endpoint
- **Agent Worker:** Process health check

### Metrics (Planned)
- Call duration, concurrent calls, sentiment distribution
- API latency, error rates
- Agent performance, routing accuracy

---

## Summary

**Ornina AI Call Center** leverages modern technologies to deliver:
- ✅ **High Performance:** Async Python (FastAPI) + React SSR
- ✅ **Real-Time Audio:** LiveKit WebRTC infrastructure
- ✅ **AI-Powered:** OpenAI GPT-4 + Whisper + TTS
- ✅ **Scalable:** Microservices architecture, horizontal scaling
- ✅ **Production-Ready:** Docker deployment, health checks, monitoring
- ✅ **Developer-Friendly:** TypeScript, type hints, automatic API docs

**Architecture Style:** Event-driven microservices with real-time audio streaming and AI agent orchestration.

---

**Document Generated:** 2025-11-12
**Scan Level:** Deep
**Next:** [Source Tree Analysis](./source-tree-analysis.md)
