import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { Container, Table, Button } from 'react-bootstrap';
import { toast } from 'react-toastify';
import AuthContext from '../Context/AuthContext.jsx';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const { authToken } = useContext(AuthContext);

  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://localhost:5500/api/admin/allusers', {
        headers: { Authorization: `Bearer ${authToken}` }
      });
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error("Failed to fetch users");
    }
  };

  const deleteUser = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await axios.delete(`http://localhost:5500/api/admin/dltuser/${userId}`, {
          headers: { Authorization: `Bearer ${authToken}` }
        });
        toast.success("User deleted successfully");
        fetchUsers();
      } catch (error) {
        console.error('Error deleting user:', error);
        toast.error("Failed to delete user");
      }
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <Container className="mt-5">
      <h2 className="text-center mb-4">Manage Users</h2>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>
                <Button variant="danger" size="sm" onClick={() => deleteUser(user._id)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default AdminUsers;
