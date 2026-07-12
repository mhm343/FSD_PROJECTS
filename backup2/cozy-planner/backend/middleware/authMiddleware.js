// Auth is disabled - using default user ID 1 for all operations
function requireAuth(req, res, next) {
  req.userId = 1;
  next();
}

function generateToken(userId) {
  return 'disabled-auth-token';
}

module.exports = { requireAuth, generateToken };