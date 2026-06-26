import React from 'react';
import { auth } from '../firebase';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { Container, Card, Box, Button } from 'antigravity'; // Replace with actual antigravity exports

const Login = () => {
  const signInWithGoogle = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider).catch((error) => {
      console.error("Error signing in with Google: ", error);
    });
  };

  return (
    <Container 
      maxWidth="sm" 
      style={{ 
        height: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '1rem'
      }}
    >
      <Card 
        style={{ 
          width: '100%', 
          padding: '2.5rem 2rem', 
          borderRadius: '16px',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08)',
          backgroundColor: '#ffffff',
          textAlign: 'center'
        }}
      >
        <Box style={{ marginBottom: '2rem' }}>
          <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 700, color: '#1a1a1a' }}>
            FYP Team Space
          </h1>
          <p style={{ margin: '0.5rem 0 0 0', fontSize: '1rem', color: '#666' }}>
            Sign in to access real-time project discussions.
          </p>
        </Box>
        
        <Button 
          onClick={signInWithGoogle}
          style={{ 
            width: '100%',
            padding: '0.85rem', 
            fontSize: '1rem',
            fontWeight: 600,
            borderRadius: '24px',
            backgroundColor: '#1677ff',
            color: '#ffffff',
            border: 'none',
            cursor: 'pointer',
            transition: 'background-color 0.2s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem'
          }}
        >
          {/* Optional: Add a Google icon SVG here */}
          Sign in with Google
        </Button>
      </Card>
    </Container>
  );
};

export default Login;
