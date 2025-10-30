ShareNotes

ShareNotes is a collaborative platform that allows users to upload, manage, and share notes securely. With authentication powered by Auth0 and file storage via Cloudinary, the app ensures that users can control access to their notes, share them publicly or privately, and explore uploaded content seamlessly.



🚀 Features

Secure authentication using Auth0

Upload and manage PDF notes

Public and private sharing (invite via email or CSV)

Browse and search notes with thumbnails

View notes in an integrated PDF reader

Full CRUD operations for uploaded notes

Seamless sharing with the Web Share API

Setup Instructions
1. Clone the Repository
``` bash
git clone https://github.com/your-username/sharenotes.git
cd sharenotes

```



2. Backend Setup

Navigate to the backend folder:
``` bash
cd backend
npm install


```


Create a .env file:
``` bash
AUTH0_DOMAIN=dev-XXXXXX.us.auth0.com
AUTH0_AUDIENCE=https://sharenote-api
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.XXXXXX.mongodb.net/?retryWrites=true&w=majority

# Cloudinary
CLOUD_NAME=your-cloud-name
CLOUD_API_KEY=XXXXXX
CLOUD_API_SECRET=XXXXXX


```

Run the backend:

``` bash
npm run dev

```


Default API runs on: http://localhost:4000



3. Frontend Setup

Navigate to the frontend folder:

``` bash
cd frontend
npm install

```
Create a .env file:
``` bash
VITE_AUTH0_DOMAIN=dev-XXXXXX.us.auth0.com
VITE_AUTH0_CLIENT_ID=XXXXXX
VITE_AUTH0_AUDIENCE=https://sharenote-api

VITE_CLOUD_NAME=your-cloud-name
VITE_PRESENT_NAME=Share_Notes_XYZ
VITE_PUBLIC_URL=http://localhost:5173

```

Run the frontend:

``` bash
npm run dev
```


Default app runs on: http://localhost:5173


Workflow

User logs in via Auth0.

Upload PDF → stored on Cloudinary → metadata saved in MongoDB.

Choose access type:

Public → visible to everyone.

Private → restricted to specific emails.

Explore page displays notes with thumbnails.

Notes can be viewed, shared, edited, or deleted from history.

✅ Tech Stack

Frontend: React (Vite), TailwindCSS, Auth0 SDK

Backend: Node.js, Express, MongoDB, Mongoose

Storage: Cloudinary

Auth: Auth0 (JWT-based)