import React from 'react';

const RenderingList = () => {
    const books = [
        { id: "1", bookName: "MALALEL", author: "M.K", publish: 2015, amount: 100 },
        { id: "2", bookName: "GAM KI ELECH", author: "L.K", publish: 2020, amount: 50 },
        { id: "3", bookName: "DAM KAR", author: "Y.S", publish: 2000, amount: 40 },
        { id: "4", bookName: "DADI GAMADI", author: "M.F", publish: 1980, amount: 200 }
    ];

    return (
        <div>
            <h1>My Books</h1>
            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Author</th>
                        <th>Published Year</th>
                        <th>Amount</th>
                    </tr>
                </thead>
                <tbody>
                    {books.map((book) => (
                        <tr key={book.id}>
                            <td>{book.id}</td>
                            <td>{book.bookName}</td>
                            <td>{book.author}</td>
                            <td>{book.publish}</td>
                            <td>{book.amount}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default RenderingList;
