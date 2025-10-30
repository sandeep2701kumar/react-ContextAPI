import React, { useContext } from 'react';
import AuthContext from './AuthContext';

export default function Profile() {
  const auth = useContext(AuthContext);
  if (!auth) return null;
  return (
    <div>
      logged in as : {auth.user.name}
      <button onClick={auth.signOut}>Sign out</button>
    </div>
  );
}
