
const API_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'
).replace(/\/+$/, '');

const API_BASE_URL = `${API_URL}/api`;

export async function getProducts() {
  const response = await fetch(`${API_BASE_URL}/products/`);

  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }

  return response.json();
}

export async function getRestaurants() {
  const response = await fetch(`${API_BASE_URL}/restaurants/`);

  if (!response.ok) {
    throw new Error('Failed to fetch restaurants');
  }

  return response.json();
}

export async function registerUser(userData) {
  const response = await fetch(`${API_BASE_URL}/register/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(Object.values(data).flat().join(' '));
  }

  return data;
}

export async function loginUser(userData) {
  const response = await fetch(`${API_BASE_URL}/login/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Login failed. Please try again.');
  }

  return data;
}

export async function createOrder(orderData) {
  const token = sessionStorage.getItem('authToken');

  const response = await fetch(`${API_BASE_URL}/orders/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Token ${token}`,
    },
    body: JSON.stringify(orderData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error || 'Unable to place your order. Please try again.'
    );
  }

  return data;
}

export async function getMyOrders() {
  const token = sessionStorage.getItem('authToken');

  const response = await fetch(`${API_BASE_URL}/my-orders/`, {
    method: 'GET',
    headers: {
      Authorization: `Token ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail || 'Unable to fetch your orders. Please try again.'
    );
  }

  return data;
}
