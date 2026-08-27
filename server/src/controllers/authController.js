import catchAsync from '../utils/catchAsync.js';
import ApiResponse from '../utils/ApiResponse.js';
import * as authService from '../services/authService.js';
import { attachCookiesToResponse } from '../utils/jwt.js';
import config from '../config/config.js';

export const login = catchAsync(async (req, res) => {
  const { email, password } = req.body;

  const result = await authService.loginUser(email, password);

  attachCookiesToResponse(res, result.token);

  res.status(200).json(
    new ApiResponse(200, {
      token: result.token,
      user: result.user,
    }, 'Login successful')
  );
});

export const logout = catchAsync(async (req, res) => {
  res.cookie('token', 'logout', {
    httpOnly: true,
    expires: new Date(Date.now() + 1000),
  });

  res.status(200).json(new ApiResponse(200, null, 'Logged out successfully'));
});

export const me = catchAsync(async (req, res) => {
  const user = await authService.getCurrentUser(req.user.id);

  res.status(200).json(new ApiResponse(200, { user }, 'User profile retrieved'));
});
