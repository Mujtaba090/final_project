import { useState } from 'react';
import { supabase } from '../lib/supabase';


export default function Auth() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    setMessage('');

    const { error } = await supabase.auth.signInWithOtp({ email });

    if (error) {
      setMessage(`❌ ${error.message}`);
    } else {
      setMessage('✅ Check your email for the login link!');
    }

    setLoading(false);
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login with Magic Link</h2>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button onClick={handleLogin} disabled={!email || loading}>
          {loading ? 'Sending...' : 'Send Magic Link'}
        </button>

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}
