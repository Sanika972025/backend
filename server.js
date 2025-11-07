const express = require('express');
const db = require('./config/db');

const cors = require('cors');

const userRoutes = require('./routes/userRoutes');
const postRoutes = require('./routes/postRoutes');

const app = express();
app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use(cors(
    {
        origin: 'http://localhost:3000',
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
        credentials: true
    }
));

//console.dir(app);


const port = 5000;


app.use('/api',userRoutes);
app.use('/api',postRoutes);

// app.get('/:id', (req,res) => {
//     console.log(req.params);
// });



app.listen(port,()=>{
    console.log(`server is running on the port ${port}`);
});
