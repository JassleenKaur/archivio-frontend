
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Signup from './Signup';
import { useAuth } from '../context/AuthContext';
import { registerUser } from '../services/api';

jest.mock('../context/AuthContext', () => ({
  useAuth: jest.fn()
}));

jest.mock('../services/api', () => ({
  registerUser: jest.fn()
}));

describe('Signup Page', () => {
  const mockLogin = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    useAuth.mockReturnValue({ login: mockLogin });
  });

  function renderSignup() {
    render(
      <MemoryRouter>
        <Signup />
      </MemoryRouter>
    );
  }

  function fillValidForm() {
    fireEvent.change(screen.getByLabelText(/first name/i), {
      target: { value: 'Test' }
    });

    fireEvent.change(screen.getByLabelText(/last name/i), {
      target: { value: 'User' }
    });

    fireEvent.change(screen.getByLabelText(/username/i), {
      target: { value: 'testuser' }
    });

    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'TEST@EXAMPLE.COM' }
    });

    fireEvent.change(screen.getByLabelText(/phone number/i), {
      target: { value: '9876543210' }
    });

    fireEvent.change(screen.getByLabelText(/^password/i), {
      target: { value: 'password123' }
    });

    fireEvent.change(screen.getByLabelText(/confirm password/i), {
      target: { value: 'password123' }
    });

    fireEvent.click(screen.getByRole('checkbox'));
  }

  test('renders the signup form', () => {
    renderSignup();

    expect(screen.getByRole('heading', {
      name: 'Create your archive.'
    })).toBeInTheDocument();

    expect(screen.getByLabelText(/first name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/last name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument();
    expect(screen.getByRole('button', {
      name: /create account/i
    })).toBeInTheDocument();
  });

  test('accepts only 10 digits in the phone number', () => {
    renderSignup();

    const phoneInput = screen.getByLabelText(/phone number/i);

    fireEvent.change(phoneInput, {
      target: { value: '98ab76543210' }
    });

    expect(phoneInput).toHaveValue('9876543210');
  });

  test('displays an error when passwords do not match', async () => {
    renderSignup();
    fillValidForm();

    fireEvent.change(screen.getByLabelText(/confirm password/i), {
      target: { value: 'different123' }
    });

    fireEvent.click(screen.getByRole('button', {
      name: /create account/i
    }));

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Your passwords do not match.'
    );

    expect(registerUser).not.toHaveBeenCalled();
  });

  test('registers the user successfully', async () => {
    registerUser.mockResolvedValue({
      user: { id: 1, username: 'testuser' }
    });

    renderSignup();
    fillValidForm();

    fireEvent.click(screen.getByRole('button', {
      name: /create account/i
    }));

    await waitFor(() => {
      expect(registerUser).toHaveBeenCalledWith({
        firstName: 'Test',
        lastName: 'User',
        username: 'testuser',
        email: 'test@example.com',
        phone: '9876543210',
        password: 'password123'
      });

      expect(mockLogin).toHaveBeenCalledWith({
        id: 1,
        username: 'testuser'
      });
    });

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Your Archivio account has been created successfully!'
    );
  });

  test('displays an error when registration fails', async () => {
    registerUser.mockRejectedValue(
      new Error('Email already exists')
    );

    renderSignup();
    fillValidForm();

    fireEvent.click(screen.getByRole('button', {
      name: /create account/i
    }));

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Email already exists'
    );

    expect(mockLogin).not.toHaveBeenCalled();
  });
});
