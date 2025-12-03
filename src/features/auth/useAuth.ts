import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { RootState } from '../../app/store';
import { setLoading, loginSuccess, loginFailed, logout as logoutAction } from './authSlice';
import { authApi } from '../../api/endpoints';
import { LoginCredentials, ApiError } from '../../types';

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, token, status } = useSelector((state: RootState) => state.auth);

  const isAuthenticated = !!token && !!user;
  const isLoading = status === 'loading';

  const login = async (credentials: LoginCredentials) => {
    try {
      dispatch(setLoading());

      const response = await authApi.login(credentials);
      const { token, user } = response.data;

      dispatch(loginSuccess({ token, user }));
      navigate('/dashboard');
    } catch (err) {
      const apiError = err as ApiError;
      toast.error(apiError.message || 'Login failed. Please try again.');
      dispatch(loginFailed());
    }
  };

  const logout = () => {
    dispatch(logoutAction());
    navigate('/login');
  };

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    login,
    logout,
  };
};
