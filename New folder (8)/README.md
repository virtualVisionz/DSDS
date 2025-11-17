# Email Website with Authentication

A modern, responsive email client with full authentication system built with HTML, CSS, and JavaScript. Features a clean interface with login, registration, inbox management, compose functionality, and email organization.

## Features

### Authentication
- **User Registration**: Create new accounts with validation
- **Secure Login**: Email and password authentication
- **Session Management**: Persistent login sessions
- **User Profiles**: Display user information in header
- **Logout Functionality**: Secure sign out with session cleanup

### Email Features
- **Inbox Management**: View, read, and organize emails
- **Compose Emails**: Create and send new messages
- **Email Folders**: Inbox, Sent, Drafts, and Trash
- **Search Functionality**: Find emails quickly
- **Reply & Forward**: Respond to emails easily
- **Mark as Read/Unread**: Visual indicators for email status
- **Delete Emails**: Move to trash with confirmation
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, professional interface with Tailwind CSS

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software required

### Installation

1. Clone or download the project files
2. Open `login.html` in your web browser to start
3. Register a new account or use demo credentials

### Demo Accounts

- **Email**: demo@example.com
- **Password**: demo123

- **Email**: john@example.com  
- **Password**: password123

### File Structure

```
email-website/
├── index.html          # Main email client interface
├── login.html          # User login page
├── register.html       # User registration page
├── auth.js            # Authentication system
├── script.js          # Email functionality
└── README.md          # This file
```

## Usage

### Authentication

1. **Registration**: Visit `register.html` to create a new account
   - Enter full name, email, and password
   - Accept terms and conditions
   - Password must be at least 6 characters

2. **Login**: Visit `login.html` to sign in
   - Use registered email and password
   - Option to remember login session
   - Forgot password link (for demo purposes)

3. **User Menu**: Click profile dropdown in header
   - View profile information
   - Access settings (placeholder)
   - Logout to end session

### Email Client

1. **Navigation**: Use sidebar to switch between folders
2. **Compose**: Click "Compose" button to write new emails
3. **Email Actions**: Reply, forward, delete emails
4. **Search**: Use search bar to find specific emails
5. **Folders**: Organize emails in Inbox, Sent, Drafts, Trash

### Security Features

- Password hashing for storage
- Session management with localStorage
- Protected routes (redirects unauthenticated users)
- Input validation and sanitization
- Remember me functionality

## Technical Details

### Technologies Used

- **HTML5**: Semantic structure and accessibility
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Vanilla JavaScript**: No external dependencies for functionality
- **Font Awesome**: Icons for UI elements
- **LocalStorage**: Client-side data persistence

### Authentication System

- **User Registration**: Email validation, password strength requirements
- **Login System**: Session management, remember me functionality
- **Security**: Basic password hashing, input validation
- **User Data**: Stored in localStorage for demo purposes

### Data Storage

- Users and emails stored in JavaScript objects in localStorage
- Sample data provided for demonstration
- In production, this would connect to a backend API and database

### Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Customization

### Authentication Features

1. **Add New Fields**: Modify registration form and user object
2. **Password Policies**: Update validation rules in auth.js
3. **Session Settings**: Adjust timeout and persistence
4. **User Roles**: Add role-based access control

### Email Features

1. **New Folders**: Add to the `emails` object and update sidebar
2. **Email Templates**: Modify the email rendering functions
3. **Styling**: Customize Tailwind classes in HTML files
4. **Functionality**: Extend JavaScript functions

### Sample Data

Initial sample users and emails are included. You can modify these in the respective JavaScript files.

## Future Enhancements

### Authentication
- Email verification
- Password reset functionality
- Two-factor authentication
- Social login options
- Account management settings

### Email Features
- Email attachments
- Rich text editor
- Email filtering and sorting
- Multiple email accounts
- Contact management
- Email templates
- Keyboard shortcuts
- Dark mode
- Export functionality

### Security
- CSRF protection
- Rate limiting
- Account lockout
- Activity logging
- Session timeout

## License

This project is open source and available under the MIT License.

## Support
For questions or issues, please refer to the code comments or open an issue in the project repository.
