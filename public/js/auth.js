// auth.js - Authentication functions using localStorage

function register(username, password) {
  const users = JSON.parse(localStorage.getItem('users')) || [];
  const existingUser = users.find(user => user.username === username);
  if (existingUser) {
    return { success: false, message: 'User already exists' };
  }
  users.push({ username, password });
  localStorage.setItem('users', JSON.stringify(users));
  return { success: true, message: 'Registration successful' };
}

function login(username, password) {
  const users = JSON.parse(localStorage.getItem('users')) || [];
  const user = users.find(user => user.username === username && user.password === password);
  if (user) {
    localStorage.setItem('currentUser', username);
    return { success: true, message: 'Login successful' };
  }
  return { success: false, message: 'Invalid credentials' };
}

function logout() {
  localStorage.removeItem('currentUser');
}

function isLoggedIn() {
  return localStorage.getItem('currentUser') !== null;
}

function getCurrentUser() {
  return localStorage.getItem('currentUser');
}