# Ornina Call Center App

AI-powered call center system with multi-language support, intelligent routing, and real-time audio streaming.

## 🎯 Overview

This is a standalone call center application featuring:
- **Real-time Voice Calls** via LiveKit WebRTC
- **AI Personas** (Reception, Sales, Complaints) powered by OpenAI
- **Multi-language Support** (Arabic & English)
- **Intelligent Routing** with sentiment analysis
- **CRM System** for customer management
- **Agent Dashboard** for monitoring
- **PWA Support** for mobile devices

## 📋 System Requirements

### Required
- **Python 3.10+** (for backend)
- **Node.js 18+** (for frontend)
- **LiveKit Server** (WebRTC media server)
- **OpenAI API Key** (for AI personas and TTS)

### Optional
- **Docker & Docker Compose** (recommended for deployment)
- **PostgreSQL** (for persistent data storage)
- **Redis** (for caching, included in Docker setup)

## 🚀 Quick Start

### Option 1: Using Docker (Recommended)

1. **Clone and Navigate**
   ```bash
   cd /var/www/CallCenterApp
   ```

2. **Setup Environment**
   ```bash
   cp .env.example .env
   cp callCenter/.env.example callCenter/.env
   cp frontend/.env.example frontend/.env.local
   ```

3. **Configure Environment Variables**
   Edit `.env`, `callCenter/.env`, and `frontend/.env.local` with your credentials:
   ```bash
   # Required in .env and callCenter/.env
   LIVEKIT_URL=ws://your-livekit-server:7880
   LIVEKIT_API_KEY=your_api_key
   LIVEKIT_API_SECRET=your_api_secret
   OPENAI_API_KEY=your_openai_key
   ```

4. **Start Services**
   ```bash
   # Development mode
   docker-compose up

   # Production mode
   docker-compose -f docker-compose.prod.yml up -d
   ```

5. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

### Option 2: Manual Setup (Without Docker)

1. **Setup Backend**
   ```bash
   cd callCenter
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   cp .env.example .env
   # Edit .env with your credentials
   ```

2. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

3. **Start Services**
   ```bash
   # From the root directory
   ./start-call-center.sh
   ```

   Or manually:
   ```bash
   # Terminal 1: Start backend
   cd callCenter
   source venv/bin/activate
   python main.py

   # Terminal 2: Start frontend
   cd frontend
   npm run dev
   ```

## 📁 Project Structure

```
CallCenterApp/
├── callCenter/              # Backend (FastAPI + LiveKit Agent)
│   ├── api.py              # REST API endpoints
│   ├── main.py             # Entry point
│   ├── call_center_agent.py # LiveKit agent worker
│   ├── config.py           # Configuration (services, programs)
│   ├── call_router.py      # IVR and routing logic
│   ├── crm_system.py       # CRM functionality
│   ├── rules_engine.py     # Business rules
│   ├── conversation_manager.py # State management
│   ├── conversation_analyzer.py # Sentiment analysis
│   ├── livekit_manager.py  # LiveKit integration
│   ├── openai_personas.py  # AI persona manager
│   ├── prompts/            # Persona prompts
│   │   ├── reception.py
│   │   ├── sales.py
│   │   └── complaints.py
│   ├── requirements.txt    # Python dependencies
│   ├── Dockerfile          # Container definition
│   └── .env.example        # Environment template
│
├── frontend/               # Frontend (Next.js + React)
│   ├── pages/             # Next.js pages
│   │   ├── callcenter.tsx # Landing page
│   │   └── callcenter/    # Call center pages
│   │       ├── call-with-audio.tsx # Main call interface
│   │       ├── agent-dashboard.tsx # Agent monitoring
│   │       └── crm-dashboard.tsx   # Customer management
│   ├── components/        # React components
│   │   ├── VideoCallInterface.tsx
│   │   ├── ChatPanel.tsx
│   │   ├── ControlBar.tsx
│   │   └── CallInfo.tsx
│   ├── hooks/            # Custom React hooks
│   │   └── useCallCenterAPI.ts
│   ├── lib/              # Utilities
│   │   ├── api.ts
│   │   └── livekit.ts
│   ├── package.json
│   ├── Dockerfile
│   └── .env.example
│
├── docs/                  # Documentation
│   ├── 00-START-HERE.md
│   ├── DEPLOYMENT_QUICK_START.md
│   ├── CALLCENTER_IMPLEMENTATION_GUIDE.md
│   ├── LIVEKIT_TROUBLESHOOTING.md
│   └── PRD.md
│
├── scripts/              # Utility scripts
│   └── diagnose-livekit.sh
│
├── docker-compose.yml    # Development orchestration
├── docker-compose.prod.yml # Production orchestration
├── .env.example          # Root environment template
├── start-call-center.sh  # Quick start script
├── .gitignore
└── README.md            # This file
```

## 🔧 Configuration

### Backend Configuration (callCenter/.env)

```bash
# LiveKit Server
LIVEKIT_URL=ws://localhost:7880
LIVEKIT_API_KEY=your_key
LIVEKIT_API_SECRET=your_secret

# OpenAI
OPENAI_API_KEY=your_key
OPENAI_MODEL=gpt-4
TTS_VOICE=nova  # Best for Arabic/English

# Call Center Settings
MAX_AGENTS=10
CALL_TIMEOUT=300
MAX_QUEUE_SIZE=50

# Features
CRM_ENABLED=True
ENABLE_SENTIMENT_ANALYSIS=True
```

### Frontend Configuration (frontend/.env.local)

```bash
NEXT_PUBLIC_LIVEKIT_URL=ws://localhost:7880
NEXT_PUBLIC_CALLCENTER_API=http://localhost:8000
NEXT_PUBLIC_CALLCENTER_ENABLED=true
```

## 🏢 Company Information (Ornina)

**Arabic:** شركة أورنينا للذكاء الاصطناعي والحلول الرقمية
**English:** Ornina AI & Digital Solutions Company

### Services Offered
1. AI Call Center
2. Film & Series Production with AI
3. AI Smart Ads
4. 2D/3D Animation with AI
5. Comprehensive Digital Platform
6. Web Design & Development with AI

### Training Programs
1. Digital Marketing Mastery (45h)
2. Digital Film Production (30h)
3. UI/UX Design (30h)
4. Coding Fundamentals (30h)
5. Fashion Design (10h)
6. Web Design & Development (30h)

**Contact:**
- Address: Syria - Damascus - Al Mezzeh
- Phone: +963-11-3349028
- Social: @ornina.official (TikTok, Facebook, YouTube, Instagram)

## 🎭 AI Personas

### 1. Reception Persona
- **Role:** First point of contact
- **Languages:** Arabic & English
- **Tasks:** Greet customers, understand intent, route to appropriate department
- **Tone:** Professional, friendly, welcoming

### 2. Sales Persona
- **Role:** Product/service promotion
- **Languages:** Arabic & English
- **Tasks:** Present offerings, answer questions, close sales
- **Tone:** Enthusiastic, persuasive, knowledgeable

### 3. Complaints Persona
- **Role:** Issue resolution
- **Languages:** Arabic & English
- **Tasks:** Listen empathetically, solve problems, create tickets
- **Tone:** Calm, understanding, solution-oriented

## 📊 API Endpoints

### Health Check
```
GET /health
```

### Call Management
```
POST /calls/start          # Start a new call
POST /calls/{id}/end       # End a call
GET  /calls/{id}/status    # Get call status
GET  /calls/active         # List active calls
```

### CRM
```
POST /tickets              # Create a ticket
GET  /tickets/{id}         # Get ticket details
GET  /customers/{id}       # Get customer info
```

### LiveKit Integration
```
POST /livekit/token        # Generate room token
GET  /livekit/rooms        # List active rooms
```

### WebSocket
```
WS /ws/updates             # Real-time updates
```

Full API documentation available at: http://localhost:8000/docs

## 🔍 Troubleshooting

### Backend Won't Start
```bash
# Check logs
docker-compose logs callcenter

# Or without Docker
tail -f /tmp/call-center-backend.log
```

### Frontend Build Issues
```bash
# Clear cache and rebuild
cd frontend
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

### LiveKit Connection Issues
```bash
# Run diagnostic script
./scripts/diagnose-livekit.sh

# Check LiveKit server status
curl http://your-livekit-server:7880/

# Verify credentials in .env
```

### Common Issues
1. **"Port already in use"**: Change ports in docker-compose.yml or .env
2. **"OpenAI API error"**: Verify OPENAI_API_KEY is valid
3. **"LiveKit connection failed"**: Check LIVEKIT_URL, API_KEY, and API_SECRET
4. **"Module not found"**: Run `pip install -r requirements.txt` or `npm install`

See [docs/LIVEKIT_TROUBLESHOOTING.md](docs/LIVEKIT_TROUBLESHOOTING.md) for more details.

## 📚 Documentation

- [00-START-HERE.md](docs/00-START-HERE.md) - Project overview
- [DEPLOYMENT_QUICK_START.md](docs/DEPLOYMENT_QUICK_START.md) - Deployment guide
- [CALLCENTER_IMPLEMENTATION_GUIDE.md](docs/CALLCENTER_IMPLEMENTATION_GUIDE.md) - Implementation details
- [LIVEKIT_TROUBLESHOOTING.md](docs/LIVEKIT_TROUBLESHOOTING.md) - LiveKit issues
- [PRD.md](docs/PRD.md) - Product requirements
- [PWA_SETUP.md](docs/PWA_SETUP.md) - Progressive Web App setup

## 🧪 Testing

```bash
# Backend tests
cd callCenter
source venv/bin/activate
pytest

# Frontend tests
cd frontend
npm test
```

## 🚢 Deployment

### Docker Production Deployment

1. **Build Images**
   ```bash
   docker-compose -f docker-compose.prod.yml build
   ```

2. **Start Services**
   ```bash
   docker-compose -f docker-compose.prod.yml up -d
   ```

3. **View Logs**
   ```bash
   docker-compose -f docker-compose.prod.yml logs -f
   ```

4. **Stop Services**
   ```bash
   docker-compose -f docker-compose.prod.yml down
   ```

### Environment Checklist
- [ ] LiveKit server running and accessible
- [ ] OpenAI API key valid and has credits
- [ ] Environment variables configured in .env.production
- [ ] Firewall rules allow ports 3000, 8000, 7880
- [ ] SSL certificates installed (for production)
- [ ] Redis configured (auto in Docker)

## 🔐 Security Notes

- **Never commit** .env files to version control
- Use **strong secrets** for production (LIVEKIT_API_SECRET)
- Enable **HTTPS** in production
- Implement **rate limiting** for API endpoints
- Regularly **update dependencies**
- Monitor **API usage** and set spending limits

## 🛠️ Development

### Adding a New Persona

1. Create prompt file in `callCenter/prompts/new_persona.py`
2. Register in `callCenter/openai_personas.py`
3. Add routing logic in `callCenter/call_router.py`
4. Update config in `callCenter/config.py`

### Modifying Call Flow

Edit `callCenter/call_router.py`:
- `route_call()` - Main routing logic
- `handle_ivr_input()` - IVR menu handling
- `transfer_call()` - Department transfers

### Adding API Endpoints

Edit `callCenter/api.py`:
```python
@app.get("/your-endpoint")
async def your_endpoint():
    return {"status": "ok"}
```

## 📈 Monitoring

### Health Checks
```bash
# Backend health
curl http://localhost:8000/health

# Check active calls
curl http://localhost:8000/calls/active

# Check agents
curl http://localhost:8000/agents
```

### Logs
```bash
# Docker logs
docker-compose logs -f callcenter
docker-compose logs -f frontend

# Manual setup logs
tail -f /tmp/call-center-backend.log
tail -f /tmp/call-center-frontend.log
tail -f callCenter/logs/*.log
```

## 🤝 Support

For issues, questions, or contributions:
1. Check [docs/](docs/) directory
2. Review [troubleshooting guide](docs/LIVEKIT_TROUBLESHOOTING.md)
3. Contact Ornina: +963-11-3349028

## 📄 License

Copyright © 2024 Ornina - All Rights Reserved

---

**Built with ❤️ by Ornina AI & Digital Solutions**
# callCenter
# callCenter
