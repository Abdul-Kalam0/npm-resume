#!/usr/bin/env node

//A shebang like #!/usr/bin/env node lets you run the file directly (e.g. ./index.js) and tells the OS which interpreter (here, Node.js) to use.

import chalk from "chalk";

const resume = `
${chalk.bold.underline("Abdul Kalam")}

${chalk.bold("Contact")}
Phone: +91-8979304521
Email: abdulkalamblycomp@gmail.com
LinkedIn: https://www.linkedin.com/in/abdul-kalam0/
GitHub: https://github.com/Abdul-Kalam0

${chalk.bold("Profile Summary")}
Backend Developer with 1+ years of experience building scalable and secure web applications using Node.js, Express.js, and MongoDB. Skilled in designing RESTful APIs, integrating OAuth 2.0, and implementing real-time communication with Socket.IO.

${chalk.bold("Work Experience")}

GL Bajaj Institute of Technology and Management (02/2025 - Present)
Technical Engineer (Backend Workshop Instructor)
- Led design and development of Spotify Clone backend system using Node.js, Express.js, MongoDB.
- Delivered onboarding sessions for 200+ junior developers.
- Architected scalable RESTful APIs with JWT authentication.

Marwadi Education Foundation’s Group of Institutions (07/2023 - 05/2024)
Software Engineer
- Engineered scalable Node.js backend for traffic forecasting using Federated Learning.
- Developed secure RESTful APIs with 100% data locality.
- Improved system throughput by 25% and reduced error rates by 30%.

${chalk.bold("Technical Skills")}
Languages: JavaScript, Python
Technologies & Tools: Node.js, Express.js, Flask, RESTful APIs, Socket.IO, PostgreSQL, MongoDB, Git, VS Code, Postman

${chalk.bold("Projects")}

Real-Time Chat Application (07/2025)
- Built real-time chat platform supporting 10K+ concurrent users.
- Secured user credentials using bcrypt hashing.
- Achieved sub-100ms latency using Socket.IO.

OAuth Server - GitHub, Google Login (06/2025)
- Designed OAuth 2.0 authorization flow without Passport.js.
- Integrated GitHub and Google OAuth.
- Secured endpoints with JWT authentication.

${chalk.bold("Education")}

Dr. B. R. Ambedkar National Institute of Technology, Jalandhar
M.Tech in Computer Science and Engineering (08/2021 - 07/2023) - CGPA: 8.12
B.Tech in Computer Science and Engineering (07/2016 - 07/2020) - CGPA: 7.91
`;

console.log(resume);
