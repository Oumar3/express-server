const express = require('express')
const { mainHandler, getHandler, postHandler, deleteHandler, putHandler, errorHandler } = require('./handler')
const { verificationData, ErrorHandler } = require('./middleware')
const { getReposByUsername } = require('./helpers/github')
const { config_db, Repo } = require('./database')


const app = express()
const port = 3000

app.use(express.json())

const dataSaveModel = async (data) => {
  const repo = new Repo({
    id: data.id,
    name: data.name,
    full_name: data.full_name
  });
  return await repo.save();
}

app.post('/repos', (req, res) => {
  const { username } = req.body;

  //get repos by username
  getReposByUsername(username).then(response => {
    //list of repos with only id, name, full_name and author(login)
    const simplifiedRepos = response.data.map(repo => ({
      id: repo.id,
      name: repo.name,
      full_name: repo.full_name,
      author: repo.owner.login
    }));

    for (const repoData of simplifiedRepos) {
      try {
        dataSaveModel(repoData);
      } catch (saveError) {
        console.error('Error saving repo:', saveError.message);
      }
    }

  }).catch(error => {
    console.error('[ERROR]', error.message);
  });
});

app.get('/repos', (req, res) => {
  Repo.find().then(repos => {
    res.json(repos);
  }).catch(error => {
    console.error('[ERROR]', error.message);
    res.status(500).json({ error: 'Internal Server Error' });
  });
});


app.get('/repos/:id', (req, res) => {
  let { id } = req.params;
  Repo.findOne({ id: id }).then(repo => {
    if (!repo) {
      return res.status(404).json({ error: 'Repository not found' });
    }
    res.status(200).json({ message: 'Repository length ' + repo.length, data: repo });
  }).catch(error => {
    console.error('[ERROR]', error.message);
    res.status(500).json({ error: 'Internal Server Error' });
  });
});

app.delete('/repos/:id', (req, res) => {
  let { id } = req.params;
  Repo.deleteOne({ id: id }).then(result => {
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Repository not found' });
    }
    res.status(200).json({ message: 'Repository deleted successfully' });
  }).catch(error => {
    console.error('[ERROR]', error.message);
    res.status(500).json({ error: 'Internal Server Error' });
  });
});

app.put('/repos/:id', (req, res) => {
  let { id } = req.params;
  const { name, full_name } = req.body;
  Repo.findOneAndUpdate({ id: id }, { name, full_name }, { new: true })
    .then(updatedRepo => {
      if (!updatedRepo) {
        return res.status(404).json({ error: 'Repository not found' });
      }
      res.status(200).json({ message: 'Repository updated successfully', data: updatedRepo });
    })
    .catch(error => {
      console.error('[ERROR]', error.message);
      res.status(500).json({ error: 'Internal Server Error' });
    });
});

app.get('/', mainHandler)
app.get('/items', getHandler)
app.post('/items', verificationData, postHandler)
app.delete('/items/:id', deleteHandler)
app.put('/items/:id', putHandler)
// app.get('*', errorHandler)

app.use(ErrorHandler)
config_db()
app.listen(port, () => {
  console.log(`Express app listening on port http://localhost:${port}`)
})
