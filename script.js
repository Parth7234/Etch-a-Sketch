let container=document.createElement('div')
const containerSize=700
container.classList.add('container')
function makeGrids(side){
    let boxCount=1;
    for(let i=0;i<side;i++){
        let rowDiv=document.createElement('div')
        rowDiv.classList.add('row')
        for(let j=0;j<side;j++){
            boxCount++;
            let box=document.createElement('span')
            box.style.height=`${Math.floor(containerSize/side)}px`
            box.style.width=`${Math.floor(containerSize/side)}px`
            box.classList.add("box");
            box.addEventListener('mouseenter',()=>{
            const r = Math.floor(Math.random() * 256); 
            const g = Math.floor(Math.random() * 256); 
            const b = Math.floor(Math.random() * 256); 
            box.style.backgroundColor=`rgb(${r}, ${g}, ${b})`;
            })
            rowDiv.append(box)
        }
        container.append(rowDiv)
    }
}

function throwError(){
    let div =document.createElement('div')
    div.textContent='Please enter a value less than 100'
    container.append(div)
}

btn=document.querySelector('button')
textbox=document.querySelector('input')

btn.addEventListener('click',()=>{
    container.innerHTML=''
    let side=parseInt(textbox.value)
    if(side>100){
        throwError()
        document.body.append(container)
    }
    else{
    makeGrids(side)
    document.body.append(container)
    }
})