# Calculator 🧮

Hi! This is a calculator project I built using C++, HTML, CSS and JavaScript.

I wanted to create a simple web calculator while learning how frontend and backend technologies work together. The interesting part of this project is that the actual calculations are handled by C++, while the frontend communicates with it through an API.

##  Features

- Addition, subtraction, multiplication and division
- Supports decimal numbers
- Handles division by zero
- Simple and interactive calculator interface
- Connects the frontend with a C++ backend

## 💻 Technologies I Used

- **C++** – For calculation logic
- **Crow** – To create the backend server
- **HTML** – To build the calculator structure
- **CSS** – To style the interface
- **JavaScript** – To handle button clicks and communicate with the backend
- **CMake** – To build the C++ application
- **Git & GitHub** – To manage and share the project

##  Project Structure

```text
Calculator/
│
├── backend/
│   └── main.cpp
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── CMakeLists.txt
├── README.md
└── .gitignore
```

##  How to Run the Project

If you want to try this project on your computer, follow these steps.

### 1. Clone the repository

```bash
git clone https://github.com/ssharanya499-dotcom/Calculator.git
```

### 2. Open the project folder

```bash
cd Calculator
```

### 3. Install the required dependencies

You need Git, CMake, MSYS2 with the UCRT64 GCC compiler, and an internet connection.

Open the MSYS2 UCRT64 terminal and install ASIO:

```bash
pacman -S mingw-w64-ucrt-x86_64-asio
```

### 4. Configure the project

Open PowerShell in the project folder:

```powershell
cmake -S . -B build
```

### 5. Build the project

```powershell
cmake --build build
```

### 6. Start the backend

```powershell
.\build\Calculator.exe
```

The C++ server will start at:

`http://localhost:18080`

### 7. Open the calculator

Open `frontend/index.html` in your browser.

Keep the backend server running while using the calculator.

##  API Testing

The frontend sends calculation requests to the C++ backend.

For example:

```text
http://localhost:18080/calculate?a=10&b=5&op=%2B
```

Expected response:

```text
15
```

## What I Learned

While building this project, I got practical experience with:

- Writing and organizing C++ code
- Creating a basic backend server
- Understanding how APIs work
- Connecting JavaScript with a C++ backend
- Using CMake to build a project
- Using Git and GitHub to manage my code

This project helped me understand how different technologies work together in a single application. I'm still learning and planning to improve it further!

##  Created by

**Sharanya S**

[GitHub Profile](https://github.com/ssharanya499-dotcom)

Thanks for checking out my project! 