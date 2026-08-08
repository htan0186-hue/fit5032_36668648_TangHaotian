# htan-library

VueJS library web application for FIT5032 Assessed Lab 5.

The app demonstrates:

- Bootstrap 5 setup in Vue 3
- Bootstrap form controls
- Vue `v-model` form binding
- Vue/JavaScript form validation
- extra validation rules for distinction-level requirements
- PrimeVue setup with Aura theme
- PrimeVue DataTable for submitted user information
- password confirmation validation
- Vue Router navigation, protected routes, and route guards
- a one-way bound Suburb field for Vue DevTools testing
- Firebase Authentication registration, sign-in, role display, and logout for Lab 7
- Firestore add, query, update, and delete book records for Lab 8
- Firebase Cloud Functions and axios calls for Lab 9

## Run the App

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the localhost URL shown in the terminal:

```text
http://127.0.0.1:5173/
```

## Build Check

To check that the Vue app builds successfully:

```bash
npm run build
```

## Important Files

- `src/components/Form.vue` - main form component with validation, password confirmation, Suburb binding and DataTable.
- `src/router/index.js` - Vue Router routes and navigation guard.
- `src/views/HomeView.vue` - Home route that renders the library form.
- `src/views/AboutView.vue` - protected About route.
- `src/views/LoginView.vue` - login page for custom routing.
- `src/views/AccessDeniedView.vue` - route guard denial page.
- `src/firebase.js` - Firebase project configuration.
- `src/firebaseAuth.js` - Firebase Authentication helpers, current user state, role storage, and console logging.
- `src/views/FirebaseRegisterView.vue` - Firebase registration page.
- `src/views/FirebaseSigninView.vue` - Firebase sign-in page with role selection and current user display.
- `src/views/FirebaseLogoutView.vue` - Firebase logout page that logs the cleared current user.
- `src/Firebase/init.js` - Firebase and Firestore initialization for Lab 8.
- `src/views/AddBookView.vue` - Add Book page that creates Firestore `books` documents.
- `src/components/BookList.vue` - Firestore query, update and delete component using `where`, `orderBy`, and `limit`.
- `functions/index.js` - Lab 9 Cloud Functions: `countBooks` and `booksForSale`.
- `src/views/GetBookCountView.vue` - Vue page that calls `countBooks`.
- `src/views/BookSalesView.vue` - Vue page that calls `booksForSale`.
- `src/style.css` - custom CSS for Activity 3 selectors.
- `src/main.js` - imports Bootstrap, configures PrimeVue, installs the router, and imports project CSS.
- `src/App.vue` - renders the navigation bar and `RouterView`.
- `src/components/JSON.vue` - previous Lab 2 component, available through the Library Data route.

## Lab 5 Features

- Password confirmation displays `Passwords do not match.` when the confirmation value differs.
- The Reason field displays `Great to have a friend` when the text includes `friend`.
- The Suburb field uses one-way `:value` binding so Vue DevTools can show that typing in the input does not update `formData.suburb`.
- Home, About, Login, Access Denied, and Library Data routes are handled by Vue Router.
- The About page is protected by a navigation guard.
- Demo login credentials: `student` / `Library123!`.

## Screenshot Guide

For the PDF report, capture:

1. Home page with the modified form running on localhost.
2. Password confirmation validation showing the `Passwords do not match.` error.
3. Vue DevTools showing the component state while testing the Suburb one-way binding.
4. About page after successful login.
5. Access Denied page or custom routing flow before login.
6. Code screenshots for `src/router/index.js`, `src/App.vue`, and `src/views/HomeView.vue`, each on a new report page.
7. GitHub commit/history page after pushing the project update.

## Lab 7 Firebase Screenshot Guide

1. Open `/firebase-register` and capture the registration page in the browser.
2. Open `src/views/FirebaseRegisterView.vue` in VS Code and capture the registration code.
3. Open `/firebase-signin`, sign in, and capture the browser page plus developer console showing `Firebase current user`.
4. Open Firebase Console > Authentication > Users and capture the registered user.
5. Sign in with two different registered accounts and roles, such as `reader` and `admin`, and capture the role evidence.
6. Open `/firebase-logout`, click logout, and capture the developer console showing `Firebase current user after logout: null`.

## Lab 8 Firestore Screenshot Guide

1. Open `/add-book` and capture the Add Book page in the browser.
2. Open `src/views/AddBookView.vue` in VS Code and capture the `addDoc(collection(db, 'books'), ...)` code.
3. Open Firebase Console > Firestore Database and capture the newly added `books` document.
4. Capture `src/components/BookList.vue` showing `where`, `orderBy`, and `limit`.
5. Use the table on `/add-book` to update a book and capture the browser and `updateDoc` code.
6. Use the table on `/add-book` to delete a book and capture the browser and `deleteDoc` code.

## Lab 9 Cloud Functions Screenshot Guide

1. Firebase CLI login, if needed: `npm run functions:login:proxy`.
2. Deploy functions with `npm run functions:deploy:proxy`. Firebase Functions deployment requires the Firebase project to be upgraded to Blaze pay-as-you-go.
3. Copy the deployed Cloud Functions base URL into `/book-counter`, for example `https://us-central1-week7-tanghaotian.cloudfunctions.net`.
4. Capture Firebase Console > Functions showing `countBooks` and your account.
5. Capture `/book-counter` showing `Total number of books`.
6. Capture `functions/index.js` showing the `countBooks` function.
7. Capture `/book-sales` showing Firestore book sale data.
8. Capture `functions/index.js` showing the `booksForSale` function.

## Lab 9 ECS Alternative

If Firebase Functions cannot be deployed because the Firebase project is not on the Blaze plan, deploy the separate ECS API instead. It is isolated from any existing master or worker service.

```bash
cd ecs-lab9-api
npm install
PORT=3009 npm start
```

If the machine needs a proxy for Google services:

```bash
HTTPS_PROXY=http://127.0.0.1:7890 PORT=3009 npm start
```

For ECS background deployment:

```bash
npm install -g pm2
cd ~/fit5032-lab9-api
npm install --omit=dev
PORT=3009 pm2 start server.js --name fit5032-lab9-api
pm2 save
```

Use this Vue base URL after deployment:

```text
http://ECS_PUBLIC_IP:3009
```
