const db = require('../config/db');

const getAllPosts = (req,res) => {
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

module. exports = {
    getAllPosts
}