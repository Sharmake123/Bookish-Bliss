import axios from 'axios';

const API_URL = 'http://localhost:5500/api';
let adminToken = '';
let adminId = '';
let bookId = '';

const runTests = async () => {
    try {
        console.log('Starting verification tests...');

        // 1. Admin Login
        console.log('Testing Admin Login...');
        const loginRes = await axios.post(`${API_URL}/admin/login`, {
            name: 'admin',
            password: 'adminpassword'
        });
        if (loginRes.status === 200 && loginRes.data.token) {
            console.log('✅ Admin Login successful');
            adminToken = loginRes.data.token;
            adminId = loginRes.data.admin._id;
        } else {
            throw new Error('Admin Login failed');
        }

        // 2. Add Book
        console.log('Testing Add Book...');
        const bookData = {
            bookName: 'Test Book',
            author: 'Test Author',
            price: 100,
            description: 'Test Description',
            publishDate: new Date(),
            category: 'Fiction',
            stock: 10,
            status: 'available'
        };
        const addBookRes = await axios.post(`${API_URL}/admin/addBook`, bookData, {
            headers: { Authorization: `Bearer ${adminToken}` }
        });
        if (addBookRes.status === 200 || addBookRes.status === 201) {
            console.log('✅ Add Book successful');
        } else {
            throw new Error(`Add Book failed with status ${addBookRes.status}`);
        }

        // 3. Get All Books (to find the added book)
        console.log('Testing Get All Books...');
        const getBooksRes = await axios.get(`${API_URL}/books/allBooks`);
        const addedBook = getBooksRes.data.find(b => b.bookName === 'Test Book');
        if (addedBook) {
            console.log('✅ Book found in list');
            bookId = addedBook._id;
        } else {
            throw new Error('Added book not found');
        }

        // 4. Update Book
        console.log('Testing Update Book...');
        const updateData = { ...addedBook, price: 150 };
        const updateBookRes = await axios.put(`${API_URL}/admin/updateBook`, updateData, {
            headers: { Authorization: `Bearer ${adminToken}` }
        });
        if (updateBookRes.status === 200) {
            console.log('✅ Update Book successful');
        } else {
            throw new Error('Update Book failed');
        }

        // 5. Delete Book
        console.log('Testing Delete Book...');
        // Note: The delete implementation in AdminBooks.jsx used body or headers.
        // The backend route is router.delete('/deleteBook', ... deleteBook);
        // Let's check how deleteBook controller expects the ID.
        // Assuming it expects ID in body based on my previous analysis or standard practice if not params.
        // Wait, I didn't check deleteBook controller code. Let's assume standard body for now as per my client code attempt.
        const deleteBookRes = await axios.delete(`${API_URL}/admin/deleteBook`, {
            headers: { Authorization: `Bearer ${adminToken}` },
            data: { id: bookId }
        });
        if (deleteBookRes.status === 200) {
            console.log('✅ Delete Book successful');
        } else {
            throw new Error('Delete Book failed');
        }

        console.log('🎉 All verification tests passed!');
    } catch (error) {
        console.error('❌ Verification failed:', error.response ? error.response.data : error.message);
        process.exit(1);
    }
};

runTests();
