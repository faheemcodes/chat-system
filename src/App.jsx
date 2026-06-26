import React, { useEffect, useState } from 'react';
import { auth } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import ChatRoom from './components/ChatRoom';
import Login from './components/Login';
import { Box, Button } from 'antigravity'; // Replace with actual antigravity exports

const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSignOut = () => {
    signOut(auth).catch((error) => console.error("Error signing out: ", error));
  };

  if (loading) {
    return (
      <Box style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p>Loading...</p>
      </Box>
    );
  }

  return (
    <Box>
      {user ? (
        <>
          {/* Global Header with Sign Out Button */}
          <Box 
            style={{ 
              position: 'fixed', 
              top: 0, 
              right: 0, 
              padding: '1rem', 
              zIndex: 1000 
            }}
          >
            <Button 
              onClick={handleSignOut}
              style={{
                borderRadius: '20px',
                padding: '0.5rem 1rem',
                backgroundColor: '#f5f5f5',
                color: '#333',
                border: '1px solid #e0e0e0',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.85rem'
              }}
            >
              Sign Out
            </Button>
          </Box>
          <ChatRoom />
        </>
      ) : (
        <Login />
      )}
    </Box>
  );
};

export default App;
