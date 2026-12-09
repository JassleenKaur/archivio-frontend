
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import Login from './Login';
import { useAuth } from '../context/AuthContext';
import { loginUser } from '../services/api';

jest.mock('../context/AuthContext', () => ({
  useAuth: jest.fn()
}));

jest.mock('../services/api', () => ({
  loginUser: jest.fn()
}));

describe('Login Page', () => {
  const mockLogin = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    useAuth.mockReturnValue({ login: mockLogin });
  });

  function renderLogin() {
    render(
      <MemoryRouter initialEntries={['/login']}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<h1>Home Page</h1>} />
        </Routes>
      </MemoryRouter>
    );
  }

  test('renders the login form', () => {
    renderLogin();

    expect(screen.getByRole('heading', {
      name: 'Return to your archive.'
    })).toBeInTheDocument();

    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  test('toggles password visibility', () => {
    renderLogin();

    const passwordInput = screen.getByLabelText(/^password$/i);

    expect(passwordInput).toHaveAttribute('type', 'password');

    fireEvent.click(screen.getByRole('button', { name: 'Show password' }));

    expect(passwordInput).toHaveAttribute('type', 'text');
    expect(screen.getByRole('button', { name: 'Hide password' })).toBeInTheDocument();
  });

  test('logs in successfully and navigates to home', async () => {
    loginUser.mockResolvedValue({
      user: { id: 1, username: 'Jassu' }
    });

    renderLogin();

    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: ' TEST@EXAMPLE.COM ' }
    });

    fireEvent.change(screen.getByLabelText(/^password$/i), {
      target: { value: 'test123' }
    });

    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(loginUser).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'test123'
      });

      expect(mockLogin).toHaveBeenCalledWith({
        id: 1,
        username: 'Jassu'
      });

      expect(screen.getByRole('heading', {
        name: 'Home Page'
      })).toBeInTheDocument();
    });
  });

  test('displays an error when login fails', async () => {
    loginUser.mockRejectedValue(new Error('Invalid credentials'));

    renderLogin();

    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'test@example.com' }
    });

    fireEvent.change(screen.getByLabelText(/^password$/i), {
      target: { value: 'wrongpassword' }
    });

    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Invalid credentials'
    );

    expect(mockLogin).not.toHaveBeenCalled();
  });
});
