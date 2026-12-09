// Demo file for the "Claude + GitHub" presentation.
// Demo users only. No real secrets are stored here.
const USERS = [{ email: 'demo@example.com', password: 'demo-pass-123' }];

function login(req, res) {
  const { email, password } = req.body || {};
  const user = USERS.find((u) => u.email === email && u.password === password);

  if (!user) {
    // Invalid login returns HTTP 401
    return res.status(401).json({ error: 'Invalid login' });
  }

  return res.status(200).json({ message: 'Login successful', email: user.email });
}

module.exports = { login };
