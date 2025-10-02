@echo off
echo Starting Todo App...

echo Starting Django backend server...
start "Backend" cmd /k "cd backend && python manage.py runserver 8000"

echo Starting React frontend server...
start "Frontend" cmd /k "cd frontend && npm start"

echo.
echo Servers are starting in new windows!
echo Backend will be at: http://localhost:8000
echo Frontend will be at: http://localhost:3000
echo.
echo To stop the servers, simply close their respective terminal windows.