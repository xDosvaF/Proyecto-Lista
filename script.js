let txtBox = document.querySelector("#input-item")
const btnSave = document.querySelector("#button-item")
let list = document.querySelector("#list-item")

function createList(){
    let newList = document.createElement("li")
    let btn = document.createElement("button")
    btn.className = "btnRemove"
    btn.addEventListener("click", ()=>{
        newList.remove()
    })
    newList.innerText = txtBox.value
    list.appendChild(newList)
    newList.appendChild(btn)
}

btnSave.addEventListener("click",()=>{
    if(txtBox.value.trim() !== ""){
        createList()
        txtBox.value = ""
    }
    else{
        alert("¡Escribe algo, coño!")
    }
})

