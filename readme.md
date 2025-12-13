# Keptel Backend

A robust Node.js/Express backend API for the Keptel web application, providing data management and business logic services.

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: Azure Cosmos DB (NoSQL)
- **Architecture**: MVC pattern
- **API**: RESTful endpoints

## Features

- Newsletter subscription management
- Contact form submission handling
- Azure Cosmos DB integration
- RESTful API design
- Error handling and validation
- CORS support for frontend integration

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Azure Cosmos DB account

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd keptel_backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:
   ```env
   # Azure Cosmos DB Configuration
   COSMOS_ENDPOINT=https://your-account.documents.azure.com:443/
   COSMOS_KEY=your_primary_key_here
   COSMOS_DATABASE=keptel_db
   COSMOS_NEWSLETTER_CONTAINER=newsletters
   COSMOS_CONTACT_CONTAINER=contacts

   # Server Configuration
   PORT=3001
   NODE_ENV=development

   # Frontend URL for CORS
   FRONTEND_URL=http://localhost:3000
   ```

## Development

Start the development server with auto-reload:

```bash
npm run dev
```

Or start the production server:

```bash
npm start
```

The API will be available at `http://localhost:3001` (or your configured PORT).

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start production server |
| `npm run dev` | Start development server with nodemon |
| `npm test` | Run test suite (if configured) |

## Project Structure

```
keptel_backend/
├── src/
│   ├── config/
│   │   └── database.js       # Cosmos DB configuration
│   ├── controllers/
│   │   ├── newsletterController.js
│   │   └── contactController.js
│   ├── models/
│   │   ├── Newsletter.js
│   │   └── Contact.js
│   ├── routes/
│   │   ├── newsletterRoutes.js
│   │   └── contactRoutes.js
│   ├── services/
│   │   ├── newsletterService.js
│   │   └── contactService.js
│   └── app.js               # Application entry point
├── .env                     # Environment variables (create this)
├── .gitignore
├── package.json
└── README.md
```

## API Endpoints

### Newsletter Endpoints

#### Subscribe to Newsletter
```http
POST /api/newsletter/subscribe
Content-Type: application/json

{
  "email": "user@example.com",
  "name": "John Doe" (optional)
}
```

**Response:**
```json
{
  "success": true,
  "message": "Successfully subscribed to newsletter"
}
```

#### Get All Subscribers (Admin)
```http
GET /api/newsletter/subscribers
```

### Contact Endpoints

#### Submit Contact Form
```http
POST /api/contact/submit
Content-Type: application/json

{
  "name": "John Doe",
  "email": "user@example.com",
  "phone": "+1234567890" (optional),
  "message": "Your message here",
  "subject": "Inquiry" (optional)
}
```

**Response:**
```json
{
  "success": true,
  "message": "Contact form submitted successfully"
}
```

#### Get All Contact Submissions (Admin)
```http
GET /api/contact/submissions
```

## Environment Variables

| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `COSMOS_ENDPOINT` | Azure Cosmos DB endpoint URL | Yes | `https://account.documents.azure.com:443/` |
| `COSMOS_KEY` | Azure Cosmos DB primary key | Yes | `your_key_here` |
| `COSMOS_DATABASE` | Database name | Yes | `keptel_db` |
| `COSMOS_NEWSLETTER_CONTAINER` | Newsletter container name | Yes | `newsletters` |
| `COSMOS_CONTACT_CONTAINER` | Contact container name | Yes | `contacts` |
| `PORT` | Server port number | No | `3001` |
| `NODE_ENV` | Environment mode | No | `development` or `production` |
| `FRONTEND_URL` | Frontend URL for CORS | Yes | `http://localhost:3000` |

## Database Setup

### Azure Cosmos DB Configuration

1. Create an Azure Cosmos DB account (SQL API)
2. Create a database named `keptel_db` (or your preferred name)
3. Create two containers:
   - **newsletters**: For newsletter subscriptions
     - Partition key: `/email`
   - **contacts**: For contact form submissions
     - Partition key: `/email`

4. Copy your Cosmos DB endpoint and primary key to the `.env` file

### Container Schema

**Newsletter Container:**
```json
{
  "id": "auto-generated-uuid",
  "email": "user@example.com",
  "name": "John Doe",
  "subscribedAt": "2025-01-15T10:30:00Z",
  "status": "active"
}
```

**Contact Container:**
```json
{
  "id": "auto-generated-uuid",
  "name": "John Doe",
  "email": "user@example.com",
  "phone": "+1234567890",
  "subject": "Inquiry",
  "message": "Contact message here",
  "submittedAt": "2025-01-15T10:30:00Z",
  "status": "new"
}
```

## Security Considerations

- Never commit `.env` file to version control
- Use environment variables for all sensitive data
- Implement rate limiting for API endpoints (recommended)
- Add authentication for admin endpoints
- Validate and sanitize all user inputs
- Use HTTPS in production

## Error Handling

The API returns standardized error responses:

```json
{
  "success": false,
  "error": "Error message here"
}
```

Common HTTP status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `404`: Not Found
- `500`: Internal Server Error

## CORS Configuration

CORS is configured to allow requests from the frontend URL specified in `FRONTEND_URL` environment variable. Update this for production deployment.

## Deployment

### Azure App Service

1. Create an Azure App Service
2. Configure environment variables in Application Settings
3. Deploy using Azure CLI or GitHub Actions

### Other Platforms

Compatible with:
- Heroku
- AWS Elastic Beanstalk
- DigitalOcean App Platform
- Google Cloud Run
- Any Node.js hosting service

Ensure all environment variables are configured in your deployment platform.

## Monitoring and Logging

Consider implementing:
- Application Insights (Azure)
- Winston or Morgan for logging
- Health check endpoints
- Performance monitoring

## Testing

Create test files in a `tests/` directory and run:

```bash
npm test
```

Recommended testing frameworks:
- Jest
- Mocha + Chai
- Supertest for API testing

## Contributing

1. Create a feature branch from `main`
2. Follow the existing code structure
3. Write tests for new features
4. Ensure all tests pass
5. Submit a pull request

## Troubleshooting

### Database Connection Issues

- Verify `COSMOS_ENDPOINT` and `COSMOS_KEY` are correct
- Check Azure Cosmos DB firewall settings
- Ensure containers exist with correct names

### Port Already in Use

Change the PORT in `.env` file or kill the process:
```bash
# Find process
lsof -i :3001

# Kill process
kill -9 <PID>
```