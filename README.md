# Express Server

This project is a simple Node.js server built with Express. It is configured to handle JSON requests and has CORS enabled to allow cross-origin requests. The server runs on port 5000.

## Project Structure

```
express-server
├── src
│   ├── app.js          # Entry point of the application
│   ├── routes
│   │   └── index.js    # Route definitions
│   └── middleware
│       └── cors.js     # CORS middleware
├── package.json        # NPM configuration file
└── README.md           # Project documentation
```

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd express-server
   ```

3. Install the dependencies:
   ```
   npm install
   ```

## Usage

To start the server, run the following command:
```
npm start
```

The server will be running on `http://localhost:5000`. You can test the API endpoints defined in the routes.

## API Endpoints

Refer to the `src/routes/index.js` file for a list of available API endpoints and their usage.