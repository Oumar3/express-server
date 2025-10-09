const mongoose = require('mongoose');

const config_db = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27018/reposGithub')
        console.log('Database connected successfully');
    }
    catch (err) {
        console.error('Database connection error:', err);
    }
};


let repoSchema = mongoose.Schema({
    // TODO: your schema here!
    id: Number,
    name: String,
    full_name: String
});

let Repo = mongoose.model('Repo', repoSchema);

module.exports = { config_db, Repo };
