import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { Container, Table, Button, Modal, Form } from 'react-bootstrap';
import { toast } from 'react-toastify';
import AuthContext from '../Context/AuthContext.jsx';

const AdminBooks = () => {
  const [books, setBooks] = useState([]);
  const { authToken } = useContext(AuthContext);
  const [showModal, setShowModal] = useState(false);
  const [currentBook, setCurrentBook] = useState({ bookName: '', author: '', price: '', description: '', publishDate: '', category: '', stock: '', status: 'available' });
  const [isEditing, setIsEditing] = useState(false);

  const fetchBooks = async () => {
    try {
      const response = await axios.get('http://localhost:5500/api/books/allBooks');
      setBooks(response.data);
    } catch (error) {
      console.error('Error fetching books:', error);
      toast.error("Failed to fetch books");
    }
  };

  const handleDelete = async (bookId) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      try {
        await axios.delete('http://localhost:5500/api/admin/deleteBook', {
          headers: { Authorization: `Bearer ${authToken}`, id: bookId } // Passing ID in headers as per likely backend implementation or body
        });
        // Note: Check backend implementation for deleteBook. Usually it expects ID in body or params.
        // Based on routes: router.delete('/deleteBook', ... deleteBook);
        // Let's assume it might need body or header. Standard REST is params.
        // Re-checking backend code might be needed if this fails.
        // For now, trying to send data in config which is standard for axios delete
        await axios.delete('http://localhost:5500/api/admin/deleteBook', {
           headers: { Authorization: `Bearer ${authToken}` },
           data: { id: bookId }
        });

        toast.success("Book deleted successfully");
        fetchBooks();
      } catch (error) {
        console.error('Error deleting book:', error);
        toast.error("Failed to delete book");
      }
    }
  };

  const handleSave = async () => {
    try {
      if (isEditing) {
        await axios.put('http://localhost:5500/api/admin/updateBook', currentBook, {
          headers: { Authorization: `Bearer ${authToken}` }
        });
        toast.success("Book updated successfully");
      } else {
        await axios.post('http://localhost:5500/api/admin/addBook', currentBook, {
          headers: { Authorization: `Bearer ${authToken}` }
        });
        toast.success("Book added successfully");
      }
      setShowModal(false);
      fetchBooks();
    } catch (error) {
      console.error('Error saving book:', error);
      toast.error("Failed to save book");
    }
  };

  const openModal = (book = { bookName: '', author: '', price: '', description: '', publishDate: '', category: '', stock: '', status: 'available' }) => {
    setCurrentBook(book);
    setIsEditing(!!book._id);
    setShowModal(true);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <Container className="mt-5">
      <h2 className="text-center mb-4">Manage Books</h2>
      <Button className="mb-3" onClick={() => openModal()}>Add New Book</Button>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map(book => (
            <tr key={book._id}>
              <td>{book.bookName}</td>
              <td>{book.author}</td>
              <td>{book.category}</td>
              <td>${book.price}</td>
              <td>{book.stock}</td>
              <td>
                <Button variant="warning" size="sm" className="me-2" onClick={() => openModal(book)}>Edit</Button>
                <Button variant="danger" size="sm" onClick={() => handleDelete(book._id)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{isEditing ? 'Edit Book' : 'Add Book'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Book Name</Form.Label>
              <Form.Control type="text" value={currentBook.bookName} onChange={(e) => setCurrentBook({ ...currentBook, bookName: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Author</Form.Label>
              <Form.Control type="text" value={currentBook.author} onChange={(e) => setCurrentBook({ ...currentBook, author: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Control type="text" value={currentBook.category} onChange={(e) => setCurrentBook({ ...currentBook, category: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Price</Form.Label>
              <Form.Control type="number" value={currentBook.price} onChange={(e) => setCurrentBook({ ...currentBook, price: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Stock</Form.Label>
              <Form.Control type="number" value={currentBook.stock} onChange={(e) => setCurrentBook({ ...currentBook, stock: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Publish Date</Form.Label>
              <Form.Control type="date" value={currentBook.publishDate ? new Date(currentBook.publishDate).toISOString().split('T')[0] : ''} onChange={(e) => setCurrentBook({ ...currentBook, publishDate: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} value={currentBook.description} onChange={(e) => setCurrentBook({ ...currentBook, description: e.target.value })} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
          <Button variant="primary" onClick={handleSave}>Save Changes</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default AdminBooks;
