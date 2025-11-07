const express = require('express');

const Router = express.Router();

const {getAllPosts} = require('../controller/postController');

Router.get('/post', getAllPosts);

module.exports = Router;
