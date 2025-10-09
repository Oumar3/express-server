
const blogs = {results : []}

module.exports.getHandler = (req,res)=>{
      return res.json(blogs)
}
module.exports.postHandler = (req,res)=>{
      const {title,content} = req.body
      if(!title || !content){
            return res.status(400).json({message : 'title and content are required'})
      }
      const id = blogs.results.length
      blogs.results.push({id, title, content})
      return res.json({message : 'blog created', id})
}

module.exports.deleteHandler = (req,res)=>{
      const {id} = req.params
      const initialLength = blogs.results.length
      blogs.results = blogs.results.filter((blog,index)=> index != id)
      if(blogs.results.length === initialLength){
            return res.status(404).json({message : 'blog not found'})
      }
      return res.json({message : 'blog deleted'})
}

module.exports.putHandler = (req,res)=>{
      const {id} = req.params
      const {title,content} = req.body
      if(!title || !content){
            return res.status(400).json({message : 'title and content are required'})
      }
      const blogIndex = blogs.results.findIndex((blog,index)=> index == id)
      if(blogIndex === -1){
            return res.status(404).json({message : 'blog not found'})
      }
      blogs.results[blogIndex] = {id: parseInt(id), title, content}
      return res.json({message : 'blog updated'})
}

module.exports.errorHandler = (req,res)=>{
      return res.status(404).json({message : 'not found'})
}
module.exports.mainHandler = (req,res)=>{
      return res.send('hello world')
}
