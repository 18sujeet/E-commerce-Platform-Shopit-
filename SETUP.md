# ⚙️ Setup Guide (Mac)

## Step 1 — Move & Unzip
Double-click the zip in Finder, then move the folder:
```bash
mv ~/Downloads/ecommerce-platform ~/ecommerce-platform
```

## Step 2 — Setup PostgreSQL
If PostgreSQL is not installed:
```bash
brew install postgresql@15
brew services start postgresql@15
```
Create the database and run the schema:
```bash
psql -U postgres -c "CREATE DATABASE ecommerce_db;"
psql -U postgres -d ecommerce_db -f ~/ecommerce-platform/backend/src/config/schema.sql
```

## Step 3 — Backend
```bash
cd ~/ecommerce-platform/backend
cp .env.example .env
# Open .env and add your DB password and a JWT secret
npm install
npm run dev
# Should print: Server running on http://localhost:5000
```

## Step 4 — Frontend (new terminal tab: Cmd+T)
```bash
cd ~/ecommerce-platform/frontend
npm install
npm start
# Browser opens at http://localhost:3000
```

## Step 5 — Push to GitHub
```bash
cd ~/ecommerce-platform
git init
git add .
git commit -m "feat: Full-stack e-commerce platform with React, Node.js and PostgreSQL"
git branch -M main
git remote add origin https://github.com/18sujeet/ecommerce-platform.git
git push -u origin main
```

## GitHub Description to Use
```
Full-stack e-commerce platform with product catalog, JWT authentication, cart management,
and order processing. Built with React.js, Node.js, Express, and PostgreSQL.
```

## GitHub Topics
```
reactjs nodejs postgresql express jwt ecommerce full-stack rest-api
```
