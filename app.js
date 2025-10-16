const formCreate = document.getElementById('form-create')
const formEdit = document.getElementById('form-edit')
const listGroupTodo = document.getElementById('list-group-todo')
const messageCreate = document.getElementById('message-create')
const time = document.getElementById('time')

// time element
const fullDay = document.getElementById('full-day')
const hourEl = document.getElementById('hour')
const minuteEl = document.getElementById('minute')
const secondEl = document.getElementById('second')

let todos = JSON.parse(localStorage.getItem('')) ? JSON.parse
(localStorage.getItem('list')) : []
console.log (todos);

formCreate.addEventListener('submit',(e)=> {
 e.preventDefault()
 const todoText = formCreate[ 'input-create'].value.trim()
 
 if(todoText.length){
    console.log(todoText)
 }else{
    messageCreate.textContent = 'Plase , enter some text..'
    setTimeout(() =>{
        messageCreate.textContent = ''
    } , 2500 )
 }
})