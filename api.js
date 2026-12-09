
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Get the saved login token
function getAuthHeaders() {
    try {
        const user = JSON.parse(
            localStorage.getItem('archivioCurrentUser')
        );

        return user?.token
            ? { Authorization: `Bearer ${user.token}` }
            : {};
    } catch {
        return {};
    }
}

// Public catalogue APIs
export async function getPopularMovies() {
    const response = await fetch(`${API_BASE_URL}/api/movies/popular`);

    if (!response.ok) {
        throw new Error('Unable to fetch movies');
    }

    return response.json();
}

export async function getBooks() {
    const response = await fetch(`${API_BASE_URL}/api/books`);

    if (!response.ok) {
        throw new Error('Unable to fetch books');
    }

    return response.json();
}

export async function getPopularMusic() {
    const response = await fetch(`${API_BASE_URL}/api/music`);

    if (!response.ok) {
        throw new Error('Unable to fetch music');
    }

    return response.json();
}

// Register
export async function registerUser(userData) {
    const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
    }

    return data;
}

// Login
export async function loginUser(userData) {
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Login failed');
    }

    return data;
}

// Add media to archive
export async function addMediaToArchive(mediaData) {
    const response = await fetch(`${API_BASE_URL}/api/archive`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            ...getAuthHeaders(),
        },
        body: JSON.stringify(mediaData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Unable to add item to archive');
    }

    return data;
}

// Get logged-in user's archive
export async function getUserArchive(userId) {
    const response = await fetch(`${API_BASE_URL}/api/archive`, {
        headers: getAuthHeaders(),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Unable to fetch archive');
    }

    return data;
}

// Remove media from archive
export async function removeMediaFromArchive(userId, mediaId) {
    const id = mediaId ?? userId;

    const response = await fetch(
        `${API_BASE_URL}/api/archive/${id}`,
        {
            method: 'DELETE',
            headers: getAuthHeaders(),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Unable to remove item from archive');
    }

    return data;
}

export default API_BASE_URL;

// Submit review
export async function submitReview(reviewData) {
    const response = await fetch(`${API_BASE_URL}/api/reviews`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            ...getAuthHeaders(),
        },
        body: JSON.stringify(reviewData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Unable to submit review');
    }

    return data;
}

// Get all reviews (public)
export async function getReviews() {
    const response = await fetch(`${API_BASE_URL}/api/reviews`);

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Unable to fetch reviews');
    }

    return data;
}

// Delete review
export async function deleteReview(reviewId, userId) {
    const response = await fetch(
        `${API_BASE_URL}/api/reviews/${reviewId}`,
        {
            method: 'DELETE',
            headers: getAuthHeaders(),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Unable to delete review');
    }

    return data;
}
