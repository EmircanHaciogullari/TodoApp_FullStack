This project is built using .NET 8 Web API, Docker (PostgreSQL), and HTML/JS/CSS.

Installation and Setup
Follow these steps to run the project on your local machine:

1. Database Configuration (Docker)
Rename the .env.example file in the root directory to .env (or create a new .env file).

Define your database password inside this file.

2. API Configuration (Backend)
Open the TodoAppApi/appsettings.json file.

In the ConnectionStrings section, update the Password field with the password you defined in the .env file.

3. Running the Application
Start the Docker container:

Bash

docker compose up -d
Start the API:

Bash

cd TodoAppApi
dotnet run
Open index.html in your browser.