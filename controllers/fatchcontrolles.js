exports.getallPosts = async (n)=>
{
    let data = []
   await fetch('https://jsonplaceholder.typicode.com/posts/'+n)
      .then(response => response.json())
      .then(json =>data= json)
      return data;
}
exports.getallComments = async ()=>
{
    let data = []
   await fetch('https://jsonplaceholder.typicode.com/comments'+n)
      .then(response => response.json())
      .then(json =>data= json)
      return data;
}
exports.getallAlbums = async ()=>
{
    let data = []
   await fetch('https://jsonplaceholder.typicode.com/albums'+n)
      .then(response => response.json())
      .then(json =>data= json)
      return data;
}
exports.getallPhotos = async ()=>
{
    let data = []
   await fetch('https://jsonplaceholder.typicode.com/photos'+n)
      .then(response => response.json())
      .then(json =>data= json)
      return data;
}
exports.getallTodos = async ()=>
{
    let data = []
   await fetch('https://jsonplaceholder.typicode.com/todos'+n)
      .then(response => response.json())
      .then(json =>data= json)
      return data;
}
exports.getallUsers = async ()=>
{
    let data = []
   await fetch('https://jsonplaceholder.typicode.com/users'+n)
      .then(response => response.json())
      .then(json =>data= json)
      return data;
}