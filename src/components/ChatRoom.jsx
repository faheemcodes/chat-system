import React, { useState, useEffect, useRef } from 'react';
import { collection, query, orderBy, limit, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../firebase'; // Assuming your Firebase config is exported as 'db'
import { Container, Card, Stack, Box, Input, Button } from 'antigravity'; // Replace with actual antigravity exports if different

const ChatRoom = () => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  // Read messages stream
  useEffect(() => {
    const q = query(
      collection(db, 'messages'),
      orderBy('createdAt'),
      limit(100)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setMessages(msgs);
    });

    return () => unsubscribe();
  }, []);

  // Auto-scroll behavior
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Write new message
  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    await addDoc(collection(db, 'messages'), {
      text: newMessage,
      createdAt: serverTimestamp(),
      senderName: auth.currentUser?.displayName || "Anonymous",
      uid: auth.currentUser?.uid,
    });

    setNewMessage('');
  };

  return (
    <Container maxWidth="md" style={{ height: '100vh', padding: '2rem 1rem' }}>
      <Card 
        style={{ 
          height: '100%', 
          display: 'flex', 
          flexDirection: 'column', 
          overflow: 'hidden',
          borderRadius: '16px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          backgroundColor: '#ffffff'
        }}
      >
        {/* Header */}
        <Box 
          padding="1.5rem" 
          borderBottom="1px solid #f0f0f0" 
          backgroundColor="#ffffff"
          style={{ zIndex: 10 }}
        >
          <h2 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 600, color: '#1a1a1a' }}>
            FYP Team Chat
          </h2>
          <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.85rem', color: '#888' }}>
            Real-time project discussion
          </p>
        </Box>

        {/* Message List Area */}
        <Stack 
          direction="column" 
          spacing="1.25rem" 
          style={{ 
            flex: 1, 
            overflowY: 'auto', 
            padding: '1.5rem', 
            backgroundColor: '#fafafa' 
          }}
        >
          {messages.map((msg) => {
            const isMe = msg.uid === auth.currentUser?.uid;
            
            return (
              <Box 
                key={msg.id}
                style={{
                  alignSelf: isMe ? 'flex-end' : 'flex-start',
                  maxWidth: '75%',
                }}
              >
                <Card 
                  style={{ 
                    padding: '0.85rem 1.25rem', 
                    // Sleek primary background for the user, muted soft gray for others
                    backgroundColor: isMe ? '#e6f4ff' : '#ffffff', 
                    color: isMe ? '#003eb3' : '#333333',
                    borderRadius: '16px',
                    borderBottomRightRadius: isMe ? '4px' : '16px',
                    borderBottomLeftRadius: isMe ? '16px' : '4px',
                    border: isMe ? 'none' : '1px solid #f0f0f0',
                    boxShadow: isMe ? 'none' : '0 1px 3px rgba(0,0,0,0.02)'
                  }}
                >
                  {!isMe && (
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.4rem', color: '#8c8c8c' }}>
                      {msg.senderName}
                    </div>
                  )}
                  <div style={{ fontSize: '0.95rem', lineHeight: '1.5' }}>
                    {msg.text}
                  </div>
                </Card>
              </Box>
            );
          })}
          {/* Scroll anchor */}
          <div ref={messagesEndRef} />
        </Stack>

        {/* Input Area */}
        <Box 
          padding="1.25rem" 
          borderTop="1px solid #f0f0f0" 
          backgroundColor="#ffffff"
        >
          <form onSubmit={sendMessage} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <Input 
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              style={{ 
                flex: 1, 
                border: '1px solid transparent', 
                backgroundColor: '#f5f5f5', 
                borderRadius: '24px',
                padding: '0.75rem 1.25rem',
                fontSize: '0.95rem',
                outline: 'none',
                transition: 'background-color 0.2s, border-color 0.2s'
              }}
              // Inline focus styling via a pseudo-class approximation or just rely on the component's internal focus state
            />
            <Button 
              type="submit" 
              disabled={!newMessage.trim()}
              style={{ 
                borderRadius: '24px', 
                padding: '0.75rem 1.5rem',
                fontWeight: 600,
                backgroundColor: newMessage.trim() ? '#1677ff' : '#e6e6e6',
                color: newMessage.trim() ? '#ffffff' : '#a6a6a6',
                border: 'none',
                cursor: newMessage.trim() ? 'pointer' : 'not-allowed',
                transition: 'background-color 0.2s'
              }}
            >
              Send
            </Button>
          </form>
        </Box>
      </Card>
    </Container>
  );
};

export default ChatRoom;
