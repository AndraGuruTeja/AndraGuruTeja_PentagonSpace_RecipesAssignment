# Pentagon Space Recipes Assignment

## Overview
This project includes a full-stack application comprising a frontend and backend. It provides functionality to parse a JSON file containing recipe data, store it in a database, and expose APIs for accessing the data. The frontend interacts with these APIs to present the recipes.

---

## 1. Code

The source code is organized as follows:

- **Backend** (inside `frontend/src/components/api.js` and related backend files):
  - Logic to parse the JSON file.
  - Store data into the database.
  - RESTful APIs for CRUD operations on recipes.

- **Frontend** (inside the `frontend/` directory):
  - User interface to view and interact with recipes.
  - Uses React with components such as `RecipeTable`, `RecipeDrawer`, and `Pagination`.
  - Communicates with backend APIs for data.

---

## 2. Database Setup

### SQL Schema

Use the following SQL schema to create the required table for recipe data:

CREATE TABLE Recipes (
id INT PRIMARY KEY AUTO_INCREMENT,
name VARCHAR(255) NOT NULL,
ingredients TEXT,
instructions TEXT
);

### Setup Script

Run the script located at `database/setup.sql` (or your preferred database client) to initialize the database schema.

mysql -u your_username -p your_database_name < database/setup.sql


Adjust the command depending on your database system and credentials.

---

## 3. API Testing

### Start Backend Server

Follow the backend setup instructions and run your API server:

npm install
npm start


or the appropriate command configured for your backend.

### Sample API Requests

- **Get all recipes**

{{baseUrl}}/recipes/search?title={{title}}&rating={{rating}}&calories={{calories}}



---

## Frontend

To start the frontend interface, run:

cd frontend
npm install
npm run dev

The frontend server will run on:  
http://localhost:5173