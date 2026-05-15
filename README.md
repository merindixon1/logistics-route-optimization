# Logistics Optimization Backend

A scalable backend system for a logistics company to optimize delivery routes, handle dynamic recalculations, and perform graph analysis.

## Tech Stack
- **Node.js** & **Express.js** (Web Framework)
- **MongoDB** & **Mongoose** (Database & ODM)
- **JSON Web Tokens (JWT)** (Authentication)

## Features & Algorithms
1. **Route Optimization & Recalculation**: Custom Dijkstra's algorithm prioritizing distance, time, and fuel, dynamically penalizing routes based on real-time traffic conditions.
2. **Circular Route Detection**: Depth-First Search (DFS) implementation to detect cyclic dependencies in the hub network graph.
3. **Analytics**: Aggregation for the Top 5 fastest active routes.

## Local Setup

### 1. Prerequisites
- Node.js installed
- MongoDB installed and running locally on port 27017

### 2. Installation
```bash
# Clone the repository and install dependencies
npm install
```

### 3. Environment Variables
Create a `.env` file in the root directory (optional since defaults exist):
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/logistics
JWT_SECRET=your_jwt_secret
```

### 4. Seed the Database
Populate the database with test data (Users, Hubs, Routes) including a cyclic dependency:
```bash
node seed.js
```
*Note the admin credentials printed in the console to get your Bearer token.*

### 5. Run the Server
```bash
# For development with nodemon
npm run dev
# OR
node src/server.js
```

## Production Scalability & Optimization Approach
To scale this system for large production usage:
1. **Database Optimization**:
   - Indexes on frequently queried fields (`trafficCondition`, `isBlocked`, `travelTime`).
   - Read Replicas to scale out read operations for analytics.
2. **Caching Strategy (Redis)**:
   - Cache results for common/static routes. Invalidate cache when an edge (route) updates.
3. **Background Jobs / Message Queues (RabbitMQ / Kafka)**:
   - Recalculation can be expensive. When a major route becomes blocked, emit an event to a queue, allowing workers to recalculate active deliveries asynchronously.
4. **Horizontal Scaling**:
   - Containerize via Docker and deploy using Kubernetes. Stateless Express instances can easily scale based on load.

## API Documentation
*A Postman Collection is provided in the repository `postman_collection.json`.*

### Core Endpoints:
- `POST /api/auth/login`: Get JWT token.
- `GET /api/optimization/path?sourceId=X&destinationId=Y`: Get optimal route using Dijkstra.
- `GET /api/optimization/detect-cycles`: Run DFS to find cycles.
- `PUT /api/routes/:id/status`: Update traffic/block status (Recalculate trigger).
- `GET /api/routes/analytics/fastest`: Top 5 fastest routes.
