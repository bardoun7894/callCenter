# API Contracts - Backend (FastAPI)

**Generated:** 2025-11-12
**Service:** Call Center Backend API
**Base URL:** `http://localhost:8000` (development) | `https://your-domain.com` (production)
**API Docs:** `/docs` (Swagger UI) | `/redoc` (ReDoc)

---

## Overview

The Call Center Backend API provides RESTful endpoints for managing calls, CRM tickets, LiveKit rooms, and real-time audio processing. All endpoints return JSON responses and support CORS for frontend integration.

---

## Authentication

**Type:** Bearer Token (JWT) - *To be implemented*
**Current:** No authentication (development mode)

**Future Implementation:**
```http
Authorization: Bearer <token>
```

---

## Core API Endpoints

### Health Check

#### GET /health
Check API health status

**Request:**
```http
GET /health HTTP/1.1
Host: localhost:8000
```

**Response:** `200 OK`
```json
{
  "status": "healthy",
  "timestamp": "2025-11-12T16:00:00Z",
  "version": "1.0.0"
}
```

---

## Call Management Endpoints

### Create New Call

#### POST /api/calls
Initiate a new call session

**Request Body:**
```json
{
  "phone_number": "+963912345678",
  "customer_name": "Ahmed Hassan",
  "customer_email": "ahmed@example.com",
  "direction": "inbound",
  "service_type": "general_inquiry"
}
```

**Response:** `201 Created`
```json
{
  "call_id": "call_abc123",
  "status": "initiated",
  "department": null,
  "started_at": "2025-11-12T16:00:00Z",
  "ivr_stage": "welcome",
  "livekit_room_token": "eyJhbGc...",
  "livekit_room_name": "call_abc123"
}
```

**Fields:**
- `phone_number` (optional): Customer phone number
- `customer_name` (optional): Customer name
- `customer_email` (optional): Customer email
- `direction`: `"inbound"` | `"outbound"`
- `service_type` (optional): Type of service requested

---

### List Calls

#### GET /api/calls
Retrieve list of calls with filtering

**Query Parameters:**
- `status` (optional): Filter by call status
- `department` (optional): Filter by department
- `limit` (optional, default: 50): Max results
- `offset` (optional, default: 0): Pagination offset

**Request:**
```http
GET /api/calls?status=in_progress&department=sales&limit=20 HTTP/1.1
Host: localhost:8000
```

**Response:** `200 OK`
```json
{
  "calls": [
    {
      "call_id": "call_abc123",
      "phone_number": "+963912345678",
      "customer_name": "Ahmed Hassan",
      "status": "in_progress",
      "department": "sales",
      "started_at": "2025-11-12T16:00:00Z",
      "talk_time_seconds": 120
    }
  ],
  "total": 1,
  "limit": 20,
  "offset": 0
}
```

---

### Get Call Details

#### GET /api/calls/{call_id}
Retrieve detailed information about a specific call

**Request:**
```http
GET /api/calls/call_abc123 HTTP/1.1
Host: localhost:8000
```

**Response:** `200 OK`
```json
{
  "call_id": "call_abc123",
  "phone_number": "+963912345678",
  "customer_name": "Ahmed Hassan",
  "customer_email": "ahmed@example.com",
  "direction": "inbound",
  "status": "in_progress",
  "department": "sales",
  "service_type": "product_inquiry",
  "ivr_stage": "department_handling",
  "started_at": "2025-11-12T16:00:00Z",
  "ended_at": null,
  "talk_time_seconds": 180,
  "collected_data": {
    "interested_in": "AI Call Center Package",
    "budget_range": "$500-$1000/month"
  },
  "bot_response_count": 8,
  "transferred_to_agent": false
}
```

**Error Responses:**
- `404 Not Found`: Call ID not found

---

### Update Call Status

#### POST /api/calls/{call_id}/status
Update the status of an existing call

**Request Body:**
```json
{
  "status": "completed",
  "notes": "Customer satisfied with demo"
}
```

**Response:** `200 OK`
```json
{
  "call_id": "call_abc123",
  "status": "completed",
  "ended_at": "2025-11-12T16:05:00Z",
  "total_duration_seconds": 300
}
```

**Valid Status Values:**
- `initiated`, `ivr_processing`, `in_queue`, `in_progress`, `transferred`, `completed`, `abandoned`, `failed`

---

### Route Call to Department

#### POST /api/calls/{call_id}/route
Route a call to a specific department based on intent

**Request Body:**
```json
{
  "department": "sales",
  "reason": "Customer expressed interest in pricing"
}
```

**Response:** `200 OK`
```json
{
  "call_id": "call_abc123",
  "previous_department": "reception",
  "new_department": "sales",
  "routed_at": "2025-11-12T16:02:00Z"
}
```

**Valid Departments:**
- `reception` - General inquiries
- `sales` - Product/service sales
- `complaints` - Issue resolution

---

### Transfer Call

#### POST /api/calls/{call_id}/transfer
Transfer call to another department or agent

**Request Body:**
```json
{
  "target_department": "complaints",
  "transfer_reason": "Customer complaint escalation",
  "preserve_context": true
}
```

**Response:** `200 OK`
```json
{
  "call_id": "call_abc123",
  "transferred": true,
  "from_department": "sales",
  "to_department": "complaints",
  "context_preserved": true,
  "transferred_at": "2025-11-12T16:03:00Z"
}
```

---

### End Call

#### POST /api/calls/{call_id}/end
Terminate an active call

**Request Body:**
```json
{
  "end_reason": "customer_disconnect",
  "summary": "Customer inquiry handled successfully",
  "follow_up_required": false
}
```

**Response:** `200 OK`
```json
{
  "call_id": "call_abc123",
  "status": "completed",
  "ended_at": "2025-11-12T16:05:00Z",
  "total_duration_seconds": 300,
  "talk_time_seconds": 250,
  "queue_time_seconds": 0
}
```

---

### Get Call Queue

#### GET /api/calls/queue
Retrieve current call queue status

**Response:** `200 OK`
```json
{
  "queue": [
    {
      "call_id": "call_xyz789",
      "customer_name": "Sara Ali",
      "phone_number": "+963911111111",
      "queue_position": 1,
      "wait_time_seconds": 45,
      "requested_department": "complaints"
    }
  ],
  "total_in_queue": 1,
  "average_wait_time_seconds": 45
}
```

---

## CRM / Ticketing Endpoints

### Create Ticket

#### POST /api/tickets
Create a new support ticket from a call

**Request Body:**
```json
{
  "customer_name": "Ahmed Hassan",
  "customer_phone": "+963912345678",
  "customer_email": "ahmed@example.com",
  "subject": "Issue with service billing",
  "description": "Customer reports incorrect charge on invoice #12345",
  "call_id": "call_abc123",
  "department": "complaints",
  "priority": "high",
  "tags": ["billing", "urgent"]
}
```

**Response:** `201 Created`
```json
{
  "ticket_id": "ticket_001",
  "call_id": "call_abc123",
  "customer_name": "Ahmed Hassan",
  "customer_phone": "+963912345678",
  "subject": "Issue with service billing",
  "department": "complaints",
  "status": "open",
  "priority": "high",
  "created_at": "2025-11-12T16:05:00Z",
  "tags": ["billing", "urgent"]
}
```

**Priority Levels:**
- `low`, `medium`, `high`, `urgent`

**Status Values:**
- `open`, `in_progress`, `pending`, `resolved`, `closed`

---

### List Tickets

#### GET /api/tickets
Retrieve list of support tickets

**Query Parameters:**
- `status` (optional): Filter by status
- `department` (optional): Filter by department
- `priority` (optional): Filter by priority
- `limit` (optional, default: 50)
- `offset` (optional, default: 0)

**Request:**
```http
GET /api/tickets?status=open&priority=high&limit=10 HTTP/1.1
Host: localhost:8000
```

**Response:** `200 OK`
```json
{
  "tickets": [
    {
      "ticket_id": "ticket_001",
      "customer_name": "Ahmed Hassan",
      "subject": "Issue with service billing",
      "status": "open",
      "priority": "high",
      "department": "complaints",
      "created_at": "2025-11-12T16:05:00Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "offset": 0
}
```

---

## LiveKit Room Management

### Generate Room Token

#### POST /api/room/token
Generate LiveKit access token for joining a room

**Request Body:**
```json
{
  "room_name": "call_abc123",
  "participant_name": "Customer",
  "metadata": {
    "customer_id": "cust_123",
    "call_id": "call_abc123"
  }
}
```

**Response:** `200 OK`
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "room_name": "call_abc123",
  "url": "wss://your-livekit-server.cloud",
  "expires_at": "2025-11-12T17:00:00Z"
}
```

---

### Create Room

#### POST /api/room/create
Create a new LiveKit room for a call

**Request Body:**
```json
{
  "room_name": "call_abc123",
  "max_participants": 5,
  "empty_timeout": 300,
  "metadata": {
    "call_id": "call_abc123",
    "department": "sales"
  }
}
```

**Response:** `201 Created`
```json
{
  "room_name": "call_abc123",
  "sid": "RM_abc123xyz",
  "created_at": "2025-11-12T16:00:00Z",
  "max_participants": 5,
  "num_participants": 0
}
```

---

### Delete Room

#### DELETE /api/room/{room_name}
Delete a LiveKit room

**Request:**
```http
DELETE /api/room/call_abc123 HTTP/1.1
Host: localhost:8000
```

**Response:** `200 OK`
```json
{
  "room_name": "call_abc123",
  "deleted": true
}
```

---

### Get Room Participants

#### GET /api/room/{room_name}/participants
List all participants in a room

**Request:**
```http
GET /api/room/call_abc123/participants HTTP/1.1
Host: localhost:8000
```

**Response:** `200 OK`
```json
{
  "room_name": "call_abc123",
  "participants": [
    {
      "sid": "PA_customer123",
      "identity": "Customer",
      "joined_at": "2025-11-12T16:00:30Z",
      "is_publisher": true,
      "metadata": "{\"customer_id\": \"cust_123\"}"
    },
    {
      "sid": "PA_agent456",
      "identity": "Agent-Sales",
      "joined_at": "2025-11-12T16:00:35Z",
      "is_publisher": true,
      "metadata": "{\"persona\": \"sales\"}"
    }
  ],
  "total": 2
}
```

---

### Mute Participant

#### POST /api/room/{room_name}/mute
Mute or unmute a participant in a room

**Request Body:**
```json
{
  "participant_identity": "Customer",
  "muted": true,
  "track_type": "audio"
}
```

**Response:** `200 OK`
```json
{
  "room_name": "call_abc123",
  "participant": "Customer",
  "muted": true,
  "track_type": "audio"
}
```

---

## Audio Processing Endpoints

### Transcribe Audio

#### POST /api/transcribe
Transcribe audio to text using OpenAI Whisper

**Request:** `multipart/form-data`
- `audio_file`: Audio file (formats: mp3, wav, ogg, m4a)
- `language` (optional): Language code (e.g., "ar" for Arabic)

**Response:** `200 OK`
```json
{
  "transcription": "مرحباً، أريد الاستفسار عن خدمات الذكاء الاصطناعي",
  "language": "ar",
  "confidence": 0.95,
  "duration_seconds": 3.5
}
```

---

### Synthesize Speech

#### POST /api/synthesize
Convert text to speech using OpenAI TTS or ElevenLabs

**Request Body:**
```json
{
  "text": "مرحباً بك في أورنينا. كيف يمكنني مساعدتك؟",
  "language": "ar",
  "voice": "nova",
  "provider": "openai"
}
```

**Response:** `200 OK`
```json
{
  "audio_url": "/audio/tts_abc123.mp3",
  "duration_seconds": 4.2,
  "format": "mp3"
}
```

**Providers:**
- `openai` - OpenAI TTS (voices: alloy, echo, fable, onyx, nova, shimmer)
- `elevenlabs` - ElevenLabs (custom Arabic voices)

---

### Serve Audio File

#### GET /audio/{filename}
Retrieve generated audio file

**Request:**
```http
GET /audio/tts_abc123.mp3 HTTP/1.1
Host: localhost:8000
```

**Response:** `200 OK`
- Content-Type: `audio/mpeg` (mp3) or `audio/wav` (wav)
- Binary audio data

---

## Conversation Management

### Send Message to Conversation

#### POST /api/conversation/{call_id}/send
Send a message in the context of a call

**Request Body:**
```json
{
  "message": "I'm interested in the AI Call Center package",
  "sender": "customer",
  "language": "en"
}
```

**Response:** `200 OK`
```json
{
  "call_id": "call_abc123",
  "message_id": "msg_001",
  "response": "Great! Our AI Call Center package includes...",
  "sentiment": "positive",
  "intent": "product_inquiry",
  "recommended_department": "sales"
}
```

---

## Data Models

### Call Model
```typescript
{
  call_id: string;                    // Unique identifier
  phone_number?: string;              // Customer phone
  customer_name?: string;             // Customer name
  customer_email?: string;            // Customer email
  direction: "inbound" | "outbound";  // Call direction
  status: CallStatus;                 // Current status
  department?: Department;            // Assigned department
  service_type?: string;              // Type of service
  assigned_agent_id?: string;         // Agent handling call
  ivr_stage: IVRStage;               // Current IVR stage
  started_at: datetime;              // Call start time
  ended_at?: datetime;               // Call end time
  queue_time_seconds: number;        // Time in queue
  talk_time_seconds: number;         // Active talk time
  total_duration_seconds: number;    // Total duration
  collected_data: Record<string, any>; // Data collected during call
  bot_response_count: number;        // AI responses sent
  transferred_to_agent: boolean;     // Human transfer flag
}
```

### Ticket Model
```typescript
{
  ticket_id: string;                 // Unique identifier
  call_id?: string;                  // Associated call
  customer_name: string;             // Customer name
  customer_phone: string;            // Customer phone
  customer_email?: string;           // Customer email
  subject: string;                   // Ticket subject
  description: string;               // Issue description
  department: Department;            // Assigned department
  status: TicketStatus;              // Current status
  priority: TicketPriority;          // Priority level
  assigned_to?: string;              // Assigned agent
  created_at: datetime;              // Creation time
  updated_at: datetime;              // Last update
  resolved_at?: datetime;            // Resolution time
  notes?: string;                    // Internal notes
  tags: string[];                    // Tags for categorization
}
```

### Enums

**CallStatus:**
`initiated` | `ivr_processing` | `in_queue` | `in_progress` | `transferred` | `completed` | `abandoned` | `failed`

**Department:**
`reception` | `sales` | `complaints`

**TicketStatus:**
`open` | `in_progress` | `pending` | `resolved` | `closed`

**TicketPriority:**
`low` | `medium` | `high` | `urgent`

**IVRStage:**
`welcome` | `collect_name` | `collect_phone` | `collect_email` | `collect_service_type` | `confirm_data` | `route_to_department` | `department_handling` | `call_ended`

---

## Error Responses

### Standard Error Format
```json
{
  "error": {
    "code": "RESOURCE_NOT_FOUND",
    "message": "Call with ID 'call_abc123' not found",
    "details": {}
  }
}
```

### HTTP Status Codes
- `200 OK` - Success
- `201 Created` - Resource created
- `400 Bad Request` - Invalid input
- `404 Not Found` - Resource not found
- `409 Conflict` - Resource conflict
- `500 Internal Server Error` - Server error

---

## Rate Limiting

**Current:** No rate limiting (development)
**Planned:** 100 requests/minute per IP

---

## Webhook Events (Planned)

Future webhook support for real-time updates:
- `call.started`
- `call.transferred`
- `call.ended`
- `ticket.created`
- `ticket.updated`

---

**API Documentation:** http://localhost:8000/docs
**Last Updated:** 2025-11-12
**Version:** 1.0.0
