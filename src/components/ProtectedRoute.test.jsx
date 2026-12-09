
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ProtectedRoute from './ProtectedRoute';

jest.mock('../context/AuthContext', () => ({
  useAuth: jest.fn()
}));

describe('ProtectedRoute', () => {
  test('redirects to login when the user is not logged in', () => {
    useAuth.mockReturnValue({ user: null });

    render(
      <MemoryRouter initialEntries={['/protected']}>
        <Routes>
          <Route path="/login" element={<h1>Login Page</h1>} />

          <Route element={<ProtectedRoute />}>
            <Route path="/protected" element={<h1>Protected Page</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'Login Page' })).toBeInTheDocument();
  });

  test('allows access when the user is logged in', () => {
    useAuth.mockReturnValue({
      user: { id: 1, username: 'testuser' }
    });

    render(
      <MemoryRouter initialEntries={['/protected']}>
        <Routes>
          <Route path="/login" element={<h1>Login Page</h1>} />

          <Route element={<ProtectedRoute />}>
            <Route path="/protected" element={<h1>Protected Page</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'Protected Page' })).toBeInTheDocument();
  });
});
