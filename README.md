# 🌍 WanderLust – Travel & Accommodation Listing Platform

WanderLust is a full-stack web application inspired by Airbnb that allows users to explore accommodation listings, create and manage their own property listings, upload property images, and share reviews and ratings.

The application provides user authentication, authorization, listing management, image storage, and review functionality through a server-rendered web interface.

## 🚀 Features

### 👤 User Authentication
- User registration and login.
- Secure password-based authentication using Passport.js.
- Session-based authentication.
- Logout functionality.
- Flash messages for login, registration, and other actions.

### 🏡 Listing Management
- View all available property listings.
- View detailed information about individual properties.
- Create new accommodation listings.
- Edit existing listings.
- Delete listings.
- Upload and update property images.
- Display listing information such as title, description, price, location, and country.

### ⭐ Reviews & Ratings
- Add reviews to property listings.
- Submit ratings from 1 to 5 stars.
- Display reviews with reviewer information.
- Delete your own reviews.
- Automatically remove associated reviews when a listing is deleted.

### 🔐 Authorization & Validation
- Restrict listing creation to authenticated users.
- Allow only listing owners to edit or delete their listings.
- Allow only review authors to delete their reviews.
- Validate listing and review data using Joi.
- Handle application errors through custom error-handling middleware.

### ☁️ Image Upload
- Upload property images using Multer.
- Store images in Cloudinary.
- Support JPG, JPEG, and PNG image formats.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Backend | Node.js, Express.js |
| Frontend | EJS, HTML, CSS, JavaScript |
| Database | MongoDB, Mongoose |
| Authentication | Passport.js, Passport Local |
| Session Management | Express Session, Connect Mongo |
| Image Storage | Cloudinary |
| File Upload | Multer, Multer Storage Cloudinary |
| Validation | Joi |
| UI Framework | Bootstrap |
| Notifications | Connect Flash |
| Template Engine | EJS, EJS-Mate |

## 🏗️ Application Architecture

The application follows a modular MVC (Model-View-Controller) architecture.

- **Models:** Define MongoDB schemas for users, listings, and reviews.
- **Views:** Render the user interface using EJS templates.
- **Controllers:** Handle application logic for listings, users, and reviews.
- **Routes:** Define application endpoints and connect them to controllers.
- **Middleware:** Handle authentication, authorization, and data validation.
- **Cloud Configuration:** Manage image uploads and storage through Cloudinary.

### Application Workflow

1. Users register or log in through Passport.js authentication.
2. Express manages user sessions using MongoDB session storage.
3. Authenticated users can create accommodation listings.
4. Listing images are uploaded and stored in Cloudinary.
5. Listing information is stored in MongoDB using Mongoose.
6. Users can view property details and submit reviews.
7. Middleware verifies ownership and permissions before allowing protected operations.

## 📂 Project Structure

```text
WanderLust-Project/
│
├── controllers/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── models/
│   ├── listing.js
│   ├── reviews.js
│   └── user.js
│
├── routes/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── views/
│   ├── layouts/
│   ├── includes/
│   ├── listings/
│   ├── users/
│   └── error.ejs
│
├── public/
│   ├── css/
│   └── js/
│
├── init/
│   ├── data.js
│   └── index.js
│
├── utils/
│   ├── ExpressError.js
│   └── wrapAsync.js
│
├── uploads/
│
├── app.js
├── cloudConfig.js
├── middleware.js
├── schema.js
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have the following installed:

- Node.js (v22 or compatible version)
- MongoDB Atlas account or MongoDB server
- Cloudinary account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/yashparthe45/WanderLust-Project.git
```

### 2. Navigate to the Project Directory

```bash
cd WanderLust-Project
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Add the following configuration:

```env
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

Replace the placeholder values with your actual MongoDB and Cloudinary credentials.

**Important:** Never commit your `.env` file or expose your database credentials and API secrets.

### 5. Start the Application

```bash
node app.js
```

The application runs on:

```text
http://localhost:8080
```

## 🗄️ Database Models

The application uses three main MongoDB models:

**1. User Model**
- Email
- Username
- Password authentication handled by Passport Local Mongoose.

**2. Listing Model**
- Title
- Description
- Image URL and filename
- Price
- Location
- Country
- Owner reference
- Reviews reference

**3. Review Model**
- Comment
- Rating
- Creation date
- Author reference

## 🔒 Security & Validation

- Passport.js for local authentication.
- Express sessions for maintaining authenticated user state.
- Connect Mongo for persistent session storage.
- Middleware-based authentication and authorization.
- Joi validation for listing and review submissions.
- Owner and review-author permission checks.
- Custom error-handling middleware.

## 🔮 Future Improvements

- Implement functional destination search.
- Add working category-based listing filters.
- Add pagination for property listings.
- Improve application responsiveness and user experience.
- Add automated testing.
- Improve error handling and application security.

## 👨‍💻 Author

**Yash Hemant Parthe**

- GitHub: [@yashparthe45](https://github.com/yashparthe45)
- LinkedIn: [Yash Parthe](https://linkedin.com/in/yash-parthe-a82765233)

---

⭐ If you find this project interesting, feel free to explore the repository and share your feedback!

