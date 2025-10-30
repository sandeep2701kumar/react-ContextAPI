import React from 'react';
import AuthContext from './AuthContext';
import Layout from './Layout';
import './style.css';

export default function App() {
  const auth = {
    user: { id: 1, name: 'sandeep' },
    signOut: () => console.log('Sign Out'),
  };
  return (
    <AuthContext.Provider value={auth}>
      <Layout />
    </AuthContext.Provider>
  );
}
