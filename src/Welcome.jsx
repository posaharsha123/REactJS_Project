import React, { useState, useEffect } from 'react';
import axios from 'axios'; // 1. Import axios

function Welcome({ user, time }) {
  const [joke, setJoke] = useState('');

  useEffect(() => {
    async function fetchJoke() {
      try {
        const response = await axios.get('https://icanhazdadjoke.com/', {
          headers: {
            Accept: 'application/json',
          },
        });
        setJoke(response.data.joke);
      } catch (error) {
        console.error('Failed to fetch joke:', error);
        setJoke('Could not fetch a joke right now, sorry!');
      }
    }
    fetchJoke();
  }, []);

  return (
    <div>
      <h2>
        Welcome back, {user.prefix}!
      </h2>
      <p>Your last session was {time} ago.</p>
      <div>
        <p>{joke ? joke : 'Loading a joke...'}</p>
      </div>
    </div>
  );
}

export default Welcome;