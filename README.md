# cs465-fullstack

## Architecture

Compare and contrast the frontend types used in the project.
The Travlr project used both Express with Handlebars and an Angular single-page application (SPA). Express generates complete HTML pages on the server and sends them to the browser, while the Angular SPA loads once and dynamically updates content through API calls. The SPA provides a more responsive user experience, but it is more complex because it requires client-side routing, state management, and authentication handling.

Why did the backend use MongoDB?
MongoDB was a good choice because it stores data as documents that closely resemble the JSON format used by the application's APIs. This allowed data to move efficiently between the database, backend, and frontend with minimal transformation. Its flexible schema also made it well suited for storing travel package information.

## Functionality

How is JSON different from JavaScript, and how does JSON connect the frontend and backend?
JavaScript is a programming language used to create application functionality, while JSON is a text-based format used to store and exchange data. In the Travlr application, JSON acted as the bridge between the frontend and backend. The backend API returned trip data as JSON, and the Angular frontend consumed that data to display information to users.

Examples of refactoring and benefits of reusable UI components.
During development, static content was replaced with data served through APIs and MongoDB, making the application more dynamic and maintainable. Code was also reorganized into reusable Angular components and services. Reusable UI components saved time because I could build them once and use them throughout the application. This reduced duplicate code, made updates easier, and helped keep the application's design consistent.

## Testing

Methods, endpoints, and security in a full stack application.
Endpoints are URLs that provide access to application functionality, while HTTP methods such as GET, POST, and PUT determine the action being performed. Testing involved verifying that endpoints returned the correct responses and handled errors appropriately. Security added additional complexity because protected endpoints required valid JWT authentication tokens, making it necessary to test both successful and failed authorization scenarios.

## Reflection

How has this course helped you reach your professional goals?
This course helped me gain practical experience building and testing a complete full stack application. I developed skills in Angular, Express, Node.js, MongoDB, RESTful APIs, and JWT authentication. These experiences strengthened my understanding of how frontend and backend technologies work together, making me a more capable and marketable software development candidate.
