# Page Turners

[My Notes](notes.md)

A reading tracking app. Users can set goals for pages, chapters, or books read. When they achieve a goal, other users are notified. They also earn personalized rewards.

> [!NOTE]
> This is a template for your startup application. You must modify this `README.md` file for each phase of your development. You only need to fill in the section for each deliverable when that deliverable is submitted in Canvas. Without completing the section for a deliverable, the TA will not know what to look for when grading your submission. Feel free to add additional information to each deliverable description, but make sure you at least have the list of rubric items and a description of what you did for each item.

> [!NOTE]
> If you are not familiar with Markdown then you should review the [documentation](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax) before continuing.

### Elevator pitch

Do you want to read more? Page Turners will help you! Set goals and track your reading progress. Use personalized rewards to motivate yourself.

### Design

![Design image](IMG_5663.jpeg)

### Key features

- Set goals in pages, chapters, or books read. Goals can have an optional end date.
- If a goal has an end date, the app will calculate how much you should read each day to achieve it.
- Users earn rewards (user entered real world rewards) for completing goals.
- When a user completes a goal, other users are notified.
- Users can enter how much they read each day.
- Goal progress will be shown based on the entered amounts read.

### Technologies

I am going to use the required technologies in the following ways.

- **HTML** - Uses correct HTML structure for application. 5 HTML pages: login, goals, reading tracker, notifications, rewards.
- **CSS** - Application styling that looks good on different screen sizes, uses good whitespace, color choice and contrast.
- **React** - Provides login, allows users to enter and view goals and rewards, backend endpoint calls. Application with component views and reactive to user's actions.
- **Service** - Backend service with endpoints for:
    - retrieving goals
    - retrieving rewards
    - creating goals
    - creating rewards
    - achieving a goal
    - earning a reward
    - entering reading
    - Register, login, and logout users. Credentials securely stored in database. Can't create goals, track reading, or earn rewards unless authenticated.
- **DB/Login** - Store authentication information, users, goals, rewards, and reading tracking in database.
- **WebSocket** - When a user completes a goal, a notification is sent to all other users.
- **3rd Party API** - Used to get book quotes that are displayed on the login page

## 🚀 Specification Deliverable

> [!NOTE]
> Fill in this sections as the submission artifact for this deliverable. You can refer to this [example](https://github.com/webprogramming260/startup-example/blob/main/README.md) for inspiration.

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Git commit requirement)
- [x] Proper use of Markdown
- [x] A concise and compelling elevator pitch
- [x] Description of key features
- [x] Description of how you will use each technology including your 3rd party API and use of WebSocket
- [x] One or more rough sketches of your application. Images must be embedded in this file using Markdown image references.

## 🚀 AWS deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] **Rented EC2 server** - I did complete this part of the deliverable.
- [x] **Leased domain name** - I did complete this part of the deliverable.
- [x] **Server accessible** from my domain: [https://pageturners.click](https://pageturners.click) - I did complete this part of the deliverable.

## 🚀 HTML deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **HTML pages** - Created five pages: login, goals, reading tracker, notifications, and rewards.
- [x] **Proper HTML element usage** - Used semantic headers, navigation, main content, sections, forms, tables, articles, and footers.
- [x] **Links** - Added navigation links between pages and a GitHub repository link in every footer.
- [x] **Text** - Added instructions, goal data, reading progress, notifications, and reward content.
- [x] **3rd party API placeholder** - The login page contains a placeholder for a daily book quote API.
- [x] **Images** - Added a boo image to the login page.
- [x] **Login placeholder** - The login page includes sign-in and account-creation form controls.
- [x] **DB data placeholder** - Included goals, reading entries, and rewards placeholders.
- [x] **WebSocket placeholder** - The notifications page includes goal completion notification placeholders.

## 🚀 CSS deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **Visually appealing colors and layout. No overflowing elements.** - I used a visually appealing and easy to read color scheme and layout.
- [X] **Use of a CSS framework** - I used Bootstrap.
- [X] **All visual elements styled using CSS** - I styled visual elements with CSS.
- [X] **Responsive to window resizing using flexbox and/or grid display** - I used rows, columns, flex utilities, and a collapsable nav bar.
- [X] **Use of a imported font** - I imported the Lora font.
- [X] **Use of different types of selectors including element, class, ID, and pseudo selectors** - I did use these selectors in styles.css.

## 🚀 React part 1: Routing deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **Bundled using Vite** - I did complete this part of the deliverable (I used vite).
- [X] **Components** - I did complete this part of the deliverable (login, goals, tracker, notifications, rewards).
- [X] **Router** - I did complete this part of the deliverable (I injected a routed component in app.jsx).

## 🚀 React part 2: Reactivity deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **All functionality implemented or mocked out** - I implemented the reading tracking, rewards and goals display, I mocked out notifications and database fetching and updating.
- [X] **Hooks** - I used useState and useEffect.

## 🚀 Service deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **Node.js/Express HTTP service** - I used node.js and express to create my service (see index.js).
- [X] **Static middleware for frontend** - I served up the front-end static content hosting (see index.js).
- [X] **Calls to third party endpoints** - I got a poem from a 3rd party api (see unauthenticated.jsx).
- [X] **Backend service endpoints** - I made backend service endpoints for retrieving, updating, and deleting goals, rewards, and login information (see index.js).
- [X] **Frontend calls service endpoints** - I made calls to the service endpoints (see authenticated.jsx, unauthenticated.jsx, goals.jsx, tracker.jsx, and rewards.jsx).
- [X] **Supports registration, login, logout, and restricted endpoint** - I did complete this part of the deliverable (see login.jsx, authenticated.jsx, unauthenticated.jsx).
- [X] **Uses BCrypt to hash passwords** - I did complete this part of the deliverable (see index.jsx).

## 🚀 DB deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **Stores data in MongoDB** - I stored goals and rewards in MongoDB (see index.js and database.js).
- [X] **Stores credentials in MongoDB** - I stored user credentials in MongoDB (see index.js and database.js).

## 🚀 WebSocket deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **Backend listens for WebSocket connection** - Backend webSocket management executed in peerProxy.js.
- [X] **Frontend makes WebSocket connection** - Frontend webSocket management executed in notifier.js.
- [X] **Data sent over WebSocket connection** - JSON representation of goal notifications.
- [X] **WebSocket data displayed** - Goal notifications displayed on Notifications view.
- [X] **Application is fully functional** - I did complete this part of the deliverable.
