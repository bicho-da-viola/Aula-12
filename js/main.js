const input = document.querySelector('#numero1')
const button = document.querySelector('.btn')
const resultado = document.querySelector('#tabuadaResult')


button.addEventListener('click', function (){
    resultado.textContent = ''
    let numero = parseInt(input.value)

    if(numero === '' || isNaN(numero)){
        resultado.textContent = 'Por favor, insira um número válido.'
        return
    }
    for(let i = 0; i <= 10; i++){
        resultado.innerHTML += `${numero} x ${i} = ${numero * i} <br>`
    }
})

//ex02
const resultado1 = document.querySelector('#resultado1')
const input2 = document.querySelector('#numero2')
const button2 = document.querySelector('#mostrar')

button2.addEventListener('click', () =>{
    const numero2 = parseInt(input2.value)
    resultado1.innerHTML = ''

    if(isNaN(numero2) || numero2 <=0){
        resultado1.innerHTML = 'Por favor, insira um número e esse número precisa ser inteiro positivo.'
        return
    }
    for(let i = 1; i <= numero2; i++){
        const p = document.createElement('p')
        p.textContent = i
        resultado1.appendChild(p)
    }
})

//ex03

const resultado3 = document.querySelector('#resultado3')
const input3 = document.querySelector('#numero3')
const button3 = document.querySelector('#mostrar3')

button3.addEventListener('click', () =>{
    const numero3 = parseInt(input3.value)
    resultado3.innerHTML = ''

    if(isNaN(numero3)){
        resultado3.innerHTML = 'Por favor, insira um número inteiro.'
        return
    }
    let i = 0
    while(i <= numero3){
        if(i %2 == 0){
            const p = document.createElement('p')
            p.textContent = i
            resultado3.appendChild(p)
        }
        i++
    }
})

