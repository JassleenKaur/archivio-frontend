
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from './Navbar';

jest.mock('../context/AuthContext', () => ({
  useAuth: jest.fn()
}));

function LocationDisplay() {
  const location = useLocation();
  return <p>Current path: {location.pathname}</p>;
}

describe('Navbar', () => {
  test('renders the logo and navigation links', () => {
    useAuth.mockReturnValue({ logout: jest.fn() });

    render(
      <MemoryRouter initialEntries={['/home']}>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByRole('link', { name: /archivio/i })).toHaveAttribute('href', '/home');
    expect(screen.getByRole('link', { name: 'HOME' })).toHaveAttribute('href', '/home');
    expect(screen.getByRole('link', { name: 'REVIEWS' })).toHaveAttribute('href', '/reviews');
  });

  test('renders the Sign Out button', () => {
    useAuth.mockReturnValue({ logout: jest.fn() });

    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByRole('button', { name: /sign out/i })).toBeInTheDocument();
  });

  test('calls logout and navigates to the home page when signed out', () => {
    const mockLogout = jest.fn();
    useAuth.mockReturnValue({ logout: mockLogout });

    render(
      <MemoryRouter initialEntries={['/home']}>
        <Navbar />
        <LocationDisplay />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /sign out/i }));

    expect(mockLogout).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Current path: /')).toBeInTheDocument();
  });
});
