const db = require('../config/db');

exports. getAllUsers = (req,res) => {
    const query = "select * from books";

    db.query(query, (err, results) => {
        if(err) {
            console.log('error fetching books', err);
        }
        else{
            res.json(results);
        }
    })
}

exports.insertUser = (req, res) => {
    const {book_id, book_name} = req.body;

    const query = "INSERT INTO books (book_id, book_name) VALUES (?,?)";

    db.query(query, [book_id,book_name], (err, results) => {
        if (err) {
            console.log('error inserting user', err);
        }
        else{
            res.json({message: 'User inserted successfully', book_id: results. insertId});
        }
    })
}

exports. getuserbyId = (req,res) => {
    const p_id = req.params.id;

    const query = "select * from pateint where p_id = ?";

    db.query(query,[p_id],(err, results) => {
        if(err){
            console.log('error fetching pateint by id', err);
        }
        else{
            res.json(results);

        }
    })
}


exports. updatetUser = (req, res) => {
    const book_id = req.params.id;
    const {book_name, author} = req.body;

    const query ="update books set book_name = ?, author = ? where book_id = ?";

    db.query(query, [ book_name, author,book_id], (err, results)=> {
        if(err){
            console.log('error updating books', err);
        }
        else{
            res.json({message: 'books updated successfully'});
        }
    })
}

exports.deleteUser = (req,res) => {
    const p_id = req.params.id;

    const query = "delete from pateint where p_id = ?";

    db.query(query,[p_id], (err, results)=> {
        if(err){
            console.log('error deleting patient', err);
        }
        else{
            res.json({message: 'pateint deleted successfully'});
        }
    })
}
