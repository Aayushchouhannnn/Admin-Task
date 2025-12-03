import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../app/store';
import { setUser, logout } from '../features/auth/authSlice';
import { authApi } from '../api/endpoints';

export const useAuthInit = () => {
  const dispatch = useDispatch();
  const token = useSelector((state: RootState) => state.auth.token);
  const user = useSelector((state: RootState) => state.auth.user);

  useEffect(() => {
    const fetchUserData = async () => {
      if (!token) {
        return;
      }

      try {
        const response = await authApi.getMe();
        dispatch(setUser(response.data.user));
      } catch (error) {
        console.error('Failed to fetch user data:', error);
        dispatch(logout());
      }
    };

    fetchUserData();
  }, [token, dispatch]);

  return { user, token };
};
