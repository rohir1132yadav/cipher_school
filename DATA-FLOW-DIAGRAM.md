# CipherSQLStudio Data Flow Diagram

## User Query Execution Flow

```
┌─────────────────┐
│   User Clicks   │
│ "Execute Query" │
└─────────┬───────┘
          │
          ▼
┌─────────────────┐     ┌─────────────────┐
│ Frontend React  │────▶│   Axios HTTP    │
│   Component     │     │    Request      │
└─────────┬───────┘     └─────────┬───────┘
          │                       │
          │                       ▼
          │            ┌─────────────────┐
          │            │   Express.js    │
          │            │     Server      │
          │            └─────────┬───────┘
          │                       │
          │                       ▼
          │            ┌─────────────────┐
          │            │  Query Security │
          │            │   Validation    │
          │            └─────────┬───────┘
          │                       │
          │                       ▼
          │            ┌─────────────────┐
          │            │ PostgreSQL DB   │
          │            │   Connection    │
          │            └─────────┬───────┘
          │                       │
          │                       ▼
          │            ┌─────────────────┐
          │            │   SQL Query     │
          │            │  Execution      │
          │            └─────────┬───────┘
          │                       │
          │                       ▼
          │            ┌─────────────────┐
          │            │   Result Set    │
          │            │   Processing    │
          │            └─────────┬───────┘
          │                       │
          │                       ▼
          │            ┌─────────────────┐
          │            │   JSON Response │
          │            │   Formatting    │
          │            └─────────┬───────┘
          │                       │
          │                       ▼
          │            ┌─────────────────┐
          │            │   HTTP Response │
          │            │   to Frontend   │
          │            └─────────┬───────┘
          │                       │
          │                       ▼
          │            ┌─────────────────┐
          │            │   React State   │
          │            │    Update       │
          │            └─────────┬───────┘
          │                       │
          │                       ▼
          │            ┌─────────────────┐
          │            │   UI Re-render  │
          │            │ Results Display │
          └─────────────────┘
```

## Key Data Transformations:

1. **User Input** → **SQL Query String**
2. **SQL Query** → **Database Connection** → **Query Execution**
3. **Raw Results** → **JSON Formatting** → **HTTP Response**
4. **Response Data** → **React State** → **UI Components**

## Security Layers:

- Input sanitization
- Query validation (SELECT only)
- SQL injection prevention
- Rate limiting
- CORS protection

## Error Handling Flow:

```
Query Error → Database Error → Server Error → JSON Error Response → UI Error Display
```

## Performance Considerations:

- Connection pooling
- Query timeouts
- Result size limits
- Caching (future enhancement)

*Note: This diagram should be drawn by hand on paper showing the complete flow from user click to result display.*