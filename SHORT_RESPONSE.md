# Short Response Questions

Answer each of these questions completely but concisely. Use the proper technical terminology. You may refer to the [Marcy Lab School Docs](https://marcylabschool.gitbook.io/marcy-lab-school-docs) or Google but do NOT copy and paste definitions or explanations verbatim.

You can earn up to 6 points for each response (3 points for writing quality, 3 points for technical content).

Before submitting your responses, use a spell checker / AI to ensure that you have no grammar or spelling mistakes.

## Question 1: Asynchronous Code

Functions like `fetch()` are "asynchronous". Explain what that means and why it is so important to be able to execute code asynchronously?

**Your Answer:**
When a function like `fetch()` is asynchronous, it means the code does not stop and wait for the result before going to the next line. It sends the request in the background and keeps running the rest of the code. When the data comes back, it returns through a Promise, and we handle it using `.then()` or `async/await`. This is important because things like API calls take time. If JavaScript waited for every request to finish, the whole app would freeze. Asynchronous code keeps the app running smoothly and lets multiple tasks happen at once.

## Question 2: GET vs. POST

What is the difference between a `GET` request and a `POST` request? Provide examples in real world applications where each might be used under the hood?

**Your Answer:**
A `GET` request is used to get data from a server, while a `POST` request is used to send new data to the server. A `GET` request usually puts the data in the URL and is used when you just want to read information without changing anything. For example, when you search for something on Amazon or open posts on Instagram, the app is probably using a `GET` request behind the scenes.

A `POST` request sends data in the request body and is used when you want to create or submit something. For example, when you sign up for an account, submit a form, or post a comment, the app uses a `POST` request to send that information to the server so it can be saved.

## Question 3: What is Vite and Why Use It?

What is Vite? What problem does it solve? And are there alternatives?

**Your Answer:**
Vite is a modern front-end build tool and development server that helps you build web apps faster. It solves the problem of slow startup times and long rebuilds that older tools had. Instead of bundling the whole app every time, Vite uses native ES modules in the browser during development. This makes the server start almost instantly and updates happen much faster.

When you build for production, Vite still bundles and optimizes the code for performance, usually using Rollup under the hood. Some alternatives to Vite are Webpack, Parcel, and Create React App, but many developers prefer Vite because it is faster, simpler to set up, and built for modern JavaScript.
