
import { render, screen, fireEvent } from '@testing-library/react';
import { AuthProvider, useAuth } from './AuthContext';

function TestComponent() {
  const { user, login, logout, updateUser } = useAuth();

  return (
    <div>
      <p data-testid="user">
        {user ? user.username : 'No user logged in'}
      </p>

      <button onClick={() => login({ id: 1, username: 'Jassu' })}>
        Login
      </button>

      <button onClick={logout}>
        Logout
      </button>

      <button onClick={() => updateUser({ id: 1, username: 'UpdatedUser' })}>
        Update User
      </button>
    </div>
  );
}

describe('AuthContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('starts with no logged-in user', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    expect(screen.getByTestId('user')).toHaveTextContent('No user logged in');
  });

  test('logs in and saves user data to localStorage', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Login' }));

    expect(screen.getByTestId('user')).toHaveTextContent('Jassu');
    expect(JSON.parse(localStorage.getItem('archivioCurrentUser'))).toEqual({
      id: 1,
      username: 'Jassu'
    });
  });

  test('logs out and removes user data from localStorage', () => {
    localStorage.setItem(
      'archivioCurrentUser',
      JSON.stringify({ id: 1, username: 'Jassu' })
    );

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Logout' }));

    expect(screen.getByTestId('user')).toHaveTextContent('No user logged in');
    expect(localStorage.getItem('archivioCurrentUser')).toBeNull();
  });

  test('updates user information in localStorage', () => {
    localStorage.setItem(
      'archivioCurrentUser',
      JSON.stringify({ id: 1, username: 'Jassu' })
    );

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Update User' }));

    expect(screen.getByTestId('user')).toHaveTextContent('UpdatedUser');
    expect(JSON.parse(localStorage.getItem('archivioCurrentUser'))).toEqual({
      id: 1,
      username: 'UpdatedUser'
    });
  });
});
