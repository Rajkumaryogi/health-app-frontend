// src/App.js
import React from 'react';
import { Amplify } from 'aws-amplify';
import { withAuthenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css';

// Configure Amplify
Amplify.configure({
  Auth: {
    region: process.env.REACT_APP_REGION,
    userPoolId: process.env.REACT_APP_USER_POOL_ID,
    userPoolWebClientId: process.env.REACT_APP_CLIENT_ID,
  }
});

function App({ signOut, user }) {
  return (
    <div className="App">
      <header>
        <h1>Health Data MVP</h1>
        <button onClick={signOut}>Sign out</button>
      </header>
      <main>
        <h2>Welcome, {user.username}!</h2>
        <p>This is your health data dashboard.</p>
        {/* Add your health data forms here later */}
      </main>
    </div>
  );
}

export default withAuthenticator(App);