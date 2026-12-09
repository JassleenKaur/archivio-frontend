
import { render, screen } from '@testing-library/react';
import MediaCard from './MediaCard';

describe('MediaCard', () => {
  test('renders the media title, category and description', () => {
    render(
      <MediaCard
        title="Doomsday"
        category="Movie"
        description="A science fiction movie."
      />
    );

    expect(screen.getByRole('heading', { name: 'Doomsday' })).toBeInTheDocument();
    expect(screen.getByText('Movie')).toBeInTheDocument();
    expect(screen.getByText('A science fiction movie.')).toBeInTheDocument();
  });

  test('renders the image when an image is provided', () => {
    render(
      <MediaCard
        title="Doomsday"
        category="Movie"
        description="A science fiction movie."
        image="https://example.com/movie.jpg"
      />
    );

    const image = screen.getByRole('img', { name: 'Doomsday' });

    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', 'https://example.com/movie.jpg');
  });

  test('does not render an image when no image is provided', () => {
    render(
      <MediaCard
        title="Doomsday"
        category="Movie"
        description="A science fiction movie."
      />
    );

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });
});
