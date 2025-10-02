# Todo App

A comprehensive cross-platform mobile application built with React (frontend) and Django REST Framework (backend) for efficient task management.

## Features

### User Authentication
- User registration and login
- Profile management (full name, email, phone number)
- Secure token-based authentication

### Task Management
- Create, read, update, and delete tasks
- Task priorities (High, Medium, Low) with color-coded indicators
- Date and time selection through calendar interface
- Repeat schedules (daily, specific weekdays, custom dates)
- Task completion tracking

### Calendar View
- Built-in calendar view highlighting upcoming tasks
- Color-coded importance markers
- Easy deadline and priority tracking

### Dashboard & Statistics
- Personalized dashboard with task overview
- Activity statistics and productivity tracking
- Completion rates and trends
- Priority breakdown visualization

### Additional Features
- Local push notifications for task reminders
- Morning, afternoon, evening, night reminder times
- Activity logging for audit trail
- Modern UI with smooth navigation

## Technology Stack

### Backend
- **Framework**: Django REST Framework
- **Database**: SQLite
- **Authentication**: Token-based authentication
- **API**: RESTful API endpoints

### Frontend
- **Framework**: React with TypeScript
- **UI Library**: Material-UI (MUI)
- **State Management**: React Context API
- **Date Handling**: date-fns and MUI Date Pickers
- **HTTP Client**: Axios

## Project Structure

```
todo-app/
├── backend/
│   ├── todo_backend/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── authentication/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── urls.py
│   ├── tasks/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── urls.py
│   ├── manage.py
│   └── db.sqlite3
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.tsx
│   │   │   └── Dashboard.tsx
│   │   ├── context/
│   │   │   └── AuthContext.tsx
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── App.tsx
│   │   └── index.tsx
│   ├── package.json
│   └── public/
└── README.md
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. (Recommended) Create and activate a virtual environment:

   ```bash
   # For Windows
   python -m venv venv
   .\venv\Scripts\activate

   # For macOS/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Run migrations:
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

4. Start the Django server:
   ```bash
   python manage.py runserver 8000
   ```

### Frontend Setup

1. In a new terminal, navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

## Usage

1. **Access the Application**: Open your browser and navigate to `http://localhost:3000`

2. **Register**: Create a new account with your email, username, full name, and password

3. **Login**: Use your credentials to sign in

4. **Create Tasks**: Click the "+" button to create new tasks with:
   - Title and description
   - Priority level (High, Medium, Low)
   - Due date and time
   - Repeat settings (daily, weekly, custom)

5. **Manage Tasks**: 
   - Mark tasks as complete
   - Edit existing tasks
   - Delete tasks
   - View tasks by priority

6. **View Statistics**: Monitor your productivity with:
   - Total tasks count
   - Completion rate
   - Priority breakdown
   - Today's tasks overview

## API Endpoints

### Authentication
- `POST /api/auth/register/` - User registration
- `POST /api/auth/login/` - User login
- `POST /api/auth/logout/` - User logout
- `GET /api/auth/profile/` - Get user profile
- `PATCH /api/auth/profile/` - Update user profile

### Tasks
- `GET /api/tasks/` - List tasks
- `POST /api/tasks/` - Create task
- `GET /api/tasks/{id}/` - Get task details
- `PATCH /api/tasks/{id}/` - Update task
- `DELETE /api/tasks/{id}/` - Delete task
- `GET /api/tasks/calendar/` - Get calendar tasks
- `GET /api/tasks/statistics/` - Get task statistics

### Reminders
- `GET /api/tasks/reminders/` - List reminders
- `POST /api/tasks/reminders/` - Create reminder
- `PATCH /api/tasks/reminders/{id}/` - Update reminder
- `DELETE /api/tasks/reminders/{id}/` - Delete reminder

### Activities
- `GET /api/tasks/activities/` - List user activities

## Database Models

### User
- email (unique)
- username
- full_name
- phone_number (optional)
- created_at
- updated_at

### Task
- title
- description (optional)
- priority (high/medium/low)
- due_date
- due_time (optional)
- is_completed
- is_repeating
- repeat_type (none/daily/weekly/custom)
- repeat_weekdays (comma-separated)
- custom_repeat_dates
- user (foreign key)
- created_at
- updated_at

### Reminder
- task (foreign key)
- reminder_time
- reminder_type (morning/afternoon/evening/night/custom)
- is_active
- created_at

### Activity
- user (foreign key)
- task (foreign key, optional)
- action (created/completed/updated/deleted)
- description
- created_at

## Features Implementation

### Priority System
- **High Priority**: Red color indicator, urgent tasks
- **Medium Priority**: Orange color indicator, important tasks
- **Low Priority**: Green color indicator, routine tasks

### Repeat Scheduling
- **Daily**: Tasks repeat every day
- **Weekly**: Tasks repeat on selected weekdays (Monday-Sunday)
- **Custom**: Tasks repeat on specific dates

### Activity Tracking
- Automatic logging of all task operations
- User activity history for productivity analysis
- Audit trail for task management

## Future Enhancements

- Mobile app development (React Native)
- Push notification system integration
- Team collaboration features
- File attachments for tasks
- Advanced filtering and search
- Data export functionality
- Integration with calendar applications

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.