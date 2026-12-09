
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import DiscoverNavbar from './DiscoverNavbar';

describe('DiscoverNavbar', () => {
  test('renders the Archivio brand linking to home', () => {
    render(
      <MemoryRouter>
        <DiscoverNavbar />
      </MemoryRouter>
    );

    const brand = screen.getByRole('link', { name: /archivio/i });

    expect(brand).toBeInTheDocument();
    expect(brand).toHaveAttribute('href', '/');
  });

  test('renders the Explore link', () => {
    render(
      <MemoryRouter>
        <DiscoverNavbar />
      </MemoryRouter>
    );

    const explore = screen.getByRole('link', { name: /explore/i });

    expect(explore).toBeInTheDocument();
    expect(explore).toHaveAttribute('href', '#collection');
  });

  test('renders the Sign In link pointing to login', () => {
    render(
      <MemoryRouter>
        <DiscoverNavbar />
      </MemoryRouter>
    );

    const signIn = screen.getByRole('link', { name: /sign in/i });

    expect(signIn).toBeInTheDocument();
    expect(signIn).toHaveAttribute('href', '/login');
  });
});
