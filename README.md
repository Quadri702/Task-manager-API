# Task Manager API

A REST API for managing personal tasks with authentication and authorization.

Built with **Node.js, Express and MongoDB**. The API allows authenticated users to create and manage their own tasks while providing filtering, sorting and pagination.

## Features

* User authentication with JWT
* Password hashing with bcrypt
* Protected routes
* Role-based authorization
* Create, read, update and delete tasks
* Filter tasks by status and priority
* Sort tasks
* Limit returned fields
* Pagination
* MongoDB database integration
* Input validation
* Centralized error handling
* Security middleware

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcryptjs
* Postman

## How It Works

Users authenticate with the API and receive a JWT.

Once authenticated, users can create and manage their own tasks. Each task is connected to the user who created it so users only have access to their own tasks.

Tasks can also be filtered, sorted and paginated through query parameters.

## Task Fields

Each task can contain:

* Title
* Description
* Status
* Priority
* Created by
* Created date

### Status

* `pending`
* `in-progress`
* `done`

### Priority

* `low`
* `medium`
* `high`

## Getting Started

### Clone the repository

```bash
git clone https://github.com/Quadri702/Task-manager-API.git
cd Task-manager-API
```

### Install dependencies

```bash
npm install
```


### Run the project

```bash
npm start
```

The API will run on the configured port.

## API

The API includes endpoints for:

* Authentication
* User management
* Task creation
* Task management
* Filtering
* Sorting
* Pagination

Use **Postman** or another API client to interact with the API.

## Author

**Quadri Gbolahan**
