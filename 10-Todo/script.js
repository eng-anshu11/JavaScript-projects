const TodoInput = document.getElementById('todo-input')
const addingBtn = document.getElementById('add-btn')
const List = document.getElementById('todo-list')


addingBtn.addEventListener('click', function () {
    const ADDING = TodoInput.value;
    console.log(ADDING);

    const li = document.createElement('li')
    li.textContent = ADDING;
    List.appendChild(li)

    TodoInput.value = ""

    const delbtn = document.createElement('button')
    delbtn.textContent = 'Delete'

    delbtn.addEventListener('click', function () {
        li.remove()
    })
    li.appendChild(delbtn)
})






































// addingBtn.addEventListener('click', function () {
   
//     const ADDING = TodoInput.value;
//     console.log(ADDING)
//     const  list =  document.createElement('li')
//     list.textContent = ADDING;
//     List.appendChild(list)
// })