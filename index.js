const myForm = document.getElementById('form')
const newsletter = document.getElementById('inputMail')
const email = document.getElementById('emailText')
const main = document.getElementById('main')
const successMessage = document.getElementById('successMessage')
const dismissBtn = document.getElementById('dismissBtn')

successMessage.hidden = true


myForm.addEventListener('submit', function(e) {
    e.preventDefault()

    const form = newsletter.value
    localStorage.setItem('email', form)

    setTimeout(() => {
        main.style.display = 'none'
        successMessage.hidden = false

        email.innerHTML = localStorage.getItem('email')

    
    }, 1000);



}

)

function dismiss(){
                                       
   successMessage.style.display = 'none'
   main.style.display = 'flex'
   form.reset()
   console.log('dismissed and reset')
}




