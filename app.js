const headerEl = document.querySelector('.heading')

const btnEl = document.querySelector('.btn')

let count = 0 

btnEl.addEventListener('click', function(){
    count ++ 
    headerEl.textContent =  (`Win a ${count} cookie`)
})

