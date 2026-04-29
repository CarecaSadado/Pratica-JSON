const form = document.querySelector("#post-form");
const inputTitle = document.getElementById("input-title");
const responsePostagem = document.getElementById("response-post")
const API_URL = "https://jsonplaceholder.typicode.com/posts";
const inputConteudo = document.getElementById("input-conteudo");
form.addEventListener("submit",async function(event){
    event.preventDefault();
    
         
         const novaPostagem = {
            title:inputTitle.ariaValueMax,
            body:inputConteudo.value,
            userId:1
         }
  

         const response = await fetch(API_URL, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(novaPostagem)     

         })
         const retornoAPI =  await response.json()
       
      
     
          responsePostagem.textContent = JSON.stringify(retornoAPI,null,2);      
          form.reset();
});

function buscarPosts() {
  fetch('https://jsonplaceholder.typicode.com/posts') 
    .then(response => {
      if (!response.ok) {
        throw new Error('Erro na requisição');
      }
      return response.json();
    })
    .then(data => {
      console.log(data); 

      const lista = document.getElementById('post-list');
      lista.innerHTML = '';

      data.slice(0, 5).forEach(post => {
        const item = document.createElement('li');
        item.textContent = post.title;
        lista.appendChild(item);
      });
    })
    .catch(error => {
      console.error('Erro:', error);
    });
}
 