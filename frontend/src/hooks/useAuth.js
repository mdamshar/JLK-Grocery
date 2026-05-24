import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { loginUser, logoutUser, registerUser, verifyOTP, forgotPassword, resetPassword, clearError } from '../redux/authSlice'

export const useAuth = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user, token, isAuthenticated, loading, error, tempEmail } = useSelector(state => state.auth)

  const login = async (credentials) => {
    const result = await dispatch(loginUser(credentials))
    if (result.payload) {
      navigate('/dashboard')
    }
    return result
  }

  const register = async (userData) => {
    const result = await dispatch(registerUser(userData))
    return result
  }

  const verify = async (email, otp) => {
    const result = await dispatch(verifyOTP({ email, otp }))
    if (result.payload) {
      navigate('/dashboard')
    }
    return result
  }

  const forgot = async (email) => {
    const result = await dispatch(forgotPassword(email))
    return result
  }

  const reset = async (token, password) => {
    const result = await dispatch(resetPassword({ token, password }))
    return result
  }

  const logout = async () => {
    await dispatch(logoutUser())
    navigate('/login')
  }

  const clear = () => dispatch(clearError())

  return {
    user,
    token,
    isAuthenticated,
    loading,
    error,
    tempEmail,
    login,
    register,
    verify,
    forgot,
    reset,
    logout,
    clearError: clear,
  }
}
