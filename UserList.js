import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(
          'https://jsonplaceholder.typicode.com/users'
        );
        setListOfUser(response.data);
        setError(null);
      } catch (err) {
        setError('Erreur lors de la récupération des données');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <div className="loading">Chargement en cours...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="user-list">
      <h1>Liste des Utilisateurs</h1>
      <div className="users-container">
        {listOfUser.map((user) => (
          <div key={user.id} className="user-card">
            <h2>{user.name}</h2>
            <p>✉️ {user.email}</p>
            <p>🏢 {user.company.name}</p>
            <p>🌐 {user.website}</p>
            <p>📍 {user.address.city}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;