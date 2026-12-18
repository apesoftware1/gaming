import { apiRequest } from '../api/client';
import { setAccessToken, clearAccessToken } from './tokenStore';

export const loginWithPassword = async ({ email, password }) => {
  const session = await apiRequest('/auth/login', { method: 'POST', body: { email, password } });
  setAccessToken(session.accessToken);
  return session.user;
};

export const registerCustomer = async (registrationDetails) => {
  const session = await apiRequest('/auth/register', {
    method: 'POST',
    body: registrationDetails,
  });
  setAccessToken(session.accessToken);
  return session.user;
};

export const logoutSession = async () => {
  try {
    await apiRequest('/auth/logout', { method: 'POST' });
  } finally {
    clearAccessToken();
  }
};
