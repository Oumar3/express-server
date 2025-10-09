const axios = require('axios');
require('dotenv').config();

let getReposByUsername = async (username) => {
    // The options object has been provided to help you out, 
    // but you'll have to fill in the URL
    let options = {
        url: `https://api.github.com/users/${username}/repos`,
        headers: {
        'User-Agent': 'request',
        'Authorization': `token ${process.env.GITHUB_TOKEN}`
        }
    };
  // TODO - Use the axios module to request repos for a specific
  return axios.get(options.url, { headers: options.headers })
}

module.exports.getReposByUsername = getReposByUsername;