# NestJS Blog API

A robust, scalable, and fully-featured RESTful CRUD API built with NestJS, Prisma ORM, and MongoDB. This project serves as the backend for a Blog application, managing the lifecycle of blog posts with proper validation, architecture, and API documentation.

## 🚀 Features

- **NestJS Architecture:** Built using modular and scalable NestJS architecture (Controllers, Services, Modules).
- **Prisma ORM with MongoDB:** Seamless database integration utilizing Prisma for type-safe database access with MongoDB.
- **Data Validation:** Implemented `@nestjs/common` `ValidationPipe` with `class-validator` and `class-transformer` to ensure robust structural validation, property whitelisting, and payload transformation.
- **RESTful Endpoints:** Complete CRUD operations for blog posts (Create, Read All, Read One, Update, Delete).
- **Standardized API Responses:** Utilizes a custom `ResponseDto` wrapper to ensure all API responses maintain a consistent shape (`status`, `message`, `data`).
- **Swagger Documentation:** Auto-generated interactive API documentation available at the `/swagger` endpoint.
- **API Versioning:** URI-based versioning enabled (defaults to `v1`).

---

## 🛠️ Tech Stack

- **Framework:** [NestJS](https://nestjs.com/) (Node.js/TypeScript)
- **Database:** [MongoDB](https://www.mongodb.com/)
- **ORM:** [Prisma](https://www.prisma.io/)
- **Validation:** `class-validator` & `class-transformer`
- **Documentation:** `@nestjs/swagger`

---

## 📦 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- [MongoDB](https://www.mongodb.com/) (Local or Atlas URL)
- npm or Yarn

### Installation

1. Clone the repository and navigate into it:

   ```bash
   cd "Blog Post"
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Create a `.env` file in the root directory and add your MongoDB connection string and server port:

   ```env
   DATABASE_URL="mongodb+srv://<username>:<password>@cluster.mongodb.net/blog-db?retryWrites=true&w=majority"
   PORT=3000
   ```

4. Generate Prisma Client:
   ```bash
   npx prisma generate
   ```

---

## 🏃 Running the Application

```bash
# Development mode
npm run start:dev

# Production mode
npm run start:prod
```

Once running, the server will be available at `http://localhost:<PORT>` (e.g., `http://localhost:3000`).

---

## 📚 API Endpoints & Swagger

Interactive API documentation is automatically generated. Once the server is running, you can access the Swagger UI at:

**`http://localhost:3000/swagger`**

### Post Endpoints (`/v1/posts`)

- `POST /v1/posts` - Create a new post
  - **Body Format:**
    ```json
    {
      "title": "My First Blog",
      "description": "This is a detailed description of my blog post."
    }
    ```
- `GET /v1/posts` - Retrieve all posts
- `GET /v1/posts/:id` - Retrieve a single post by ID
- `PATCH /v1/posts/:id` - Update an existing post by ID
- `DELETE /v1/posts/:id` - Delete a post by ID

---

## 🏗️ Project Structure Highlights

- **`src/main.ts`**: Application entry point. Configures global pipes (validation), Swagger documentation, and URI versioning.
- **`prisma/schema.prisma`**: Defines the `Post` model for MongoDB (utilizing `@db.ObjectId`) and Prisma client configuration.
- **`src/post/`**: The core resource module containing the controller, service, and DTOs.
  - **`post.controller.ts`**: Handles incoming HTTP requests and structures responses using `ResponseDto`.
  - **`post.service.ts`**: Encapsulates business logic and interacts with the Prisma service.
  - **`dto/`**: Contains `CreatePostDto` and `UpdatePostDto` with proper validation decorators (`@IsString`, `@IsNotEmpty`, `@Length`).
- **`src/common/dto/`**: Houses the standardized response wrapper (`ResponseDto`).

