import catchAsync from '../utils/catchAsync.js';
import ApiError from '../utils/ApiError.js';
import { verifyToken } from '../utils/jwt.js';
import User from '../models/User.js';

const protect = catchAsync(async (req, _res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }

  if (!token) {
    return next(
      new ApiError(401, 'You are not logged in. Please log in to get access.')
    );
  }

  const decoded = verifyToken(token);

  const currentUser = await User.findById(decoded.id);
  if (!currentUser) {
    return next(
      new ApiError(401, 'The user belonging to this token no longer exists.')
    );
  }

  if (!currentUser.isActive) {
    return next(
      new ApiError(401, 'Your account has been deactivated.')
    );
  }

  if (currentUser.changedPasswordAfter(decoded.iat)) {
    return next(
      new ApiError(401, 'User recently changed password! Please log in again.')
    );
  }

  req.user = currentUser;
  next();
});

const restrictTo = (...roles) => {
  return (req, _res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new ApiError(403, 'You do not have permission to perform this action')
      );
    }
    next();
  };
};

export { protect, restrictTo };
