# LostLink

Campus lost and found: React client, Express API, MongoDB Atlas.

## Requirements
Node.js 22.12 or newer, and a MongoDB Atlas cluster with a database user and your IP
address allowed under Network Access.

## Install
    cd server
    npm install
    cp .env.example .env      # then put your Atlas URI in .env
    cd ../client
    npm install
    cp .env.example .env

In Windows Command Prompt use `copy` instead of `cp`.

## Run (two terminals, from the lostlink folder)
    cd server && npm run dev
    cd client && npm run dev

API: http://localhost:5000/api/health
App: http://localhost:5173
