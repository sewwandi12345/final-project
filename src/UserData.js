// UserData.js
import React, { useState } from 'react';
import { ref, get } from 'firebase/database';
// GuiderList.jsx or UserData.js
import { database } from '../../firebase';


function UserData() {
  const [userData, setUserData] = useState(null);
  const [userId, setUserId] = useState('');

  const readUserData = () => {
    const userRef = ref(database, 'users/' + userId);
    get(userRef)
      .then((snapshot) => {
        if (snapshot.exists()) {
          setUserData(snapshot.val());
        } else {
          console.log('No data available');
          setUserData(null);
        }
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter User ID"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
      />
      <button onClick={readUserData}>Read User Data</button>
      {userData && (
        <div>
          <h3>User Data:</h3>
          <p>Username: {userData.username}</p>
          <p>Email: {userData.email}</p>
        </div>
      )}
    </div>
  );
}

export default UserData;
