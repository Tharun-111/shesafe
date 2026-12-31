import React from 'react';
import { Link } from 'react-router-dom';

export default function Register() {
  return (
    <main className="page" style={{ textAlign: 'center', paddingTop: 48 }}>
      <h1 className="page-title">Registration unavailable</h1>
      <p style={{ color: 'var(--muted)', margin: '16px 0' }}>
        This portfolio simulation does not create real accounts or collect personal data.
        Use the fictional demonstration sign-in instead.
      </p>
      <Link className="btn btn-primary" to="/login">Return to demo sign in</Link>
    </main>
  );
}
