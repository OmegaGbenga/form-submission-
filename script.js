let formGroup = document.querySelectorAll(".form-group")
let username =document.getElementById("username")
let email= document.getElementById("email")
let password= document.getElementById("password")
let confirmPassword= document.getElementById("confirmPassword")
let form=document.querySelector("#registration-form")

form.addEventListener("submit", function(e){
    e.preventDefault();

    const isRequiredValid=checkRequired([username,email,password,confirmPassword])

    let isFormValid=isRequiredValid

    if(isRequiredValid){
        const isUsernameValid= checkLength(username,3,15)
        const isEmailvalid=checkEmail(email)
        const isPasswordValid=checkLength(password,6,25)
        const isPasswordsMatch = checkPasswordsMatch(password,confirmPassword)

        isFormValid= isUsernameValid && isEmailvalid && isPasswordValid && isPasswordsMatch 
    }

    if(isFormValid){
    alert("Registrattion Successful")
    form.reset()

    document.querySelectorAll(".form-group").forEach(group=>{
        group.className="form-group"
    })
}
});




function checkPasswordsMatch(input1, input2){
    if(input1.value !== input2.value){
        showError(input2,"passwords do not match")
    }

    return true
}

function checkEmail(email){
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(emailRegex.test(email.value.trim())){
        showSuccess(email)
    }else{
        showError(email, "Email is not valid")
        return false
    }
    return true
}

function checkLength(input,min,max){
    if (input.value.length < min){
        showError(input, `${formatFieldName(input)}must be at least ${min} characters.`)

        return false
    } else if(input.value.length > max){
        showError(input, `${formatFieldName(input)}must be less than ${max} characters`)
        return false
    } else{
        showSuccess(input)
        return true
    }
    
}

function checkRequired(inputArray){
    let isValid=true
    inputArray.forEach(input => {
    if(input.value.trim()===""){
        showError(input, `${formatFieldName(input)} is required`)
        isValid=false
    }else{
        showSuccess(input)
    }
    })
    return isValid
}

function formatFieldName(input){
    return input.id.charAt(0).toUpperCase() + input.id.slice(1)
}

function showError(input, message){
    const formGroup=input.parentElement;
    formGroup.className= "form-group error"
    const small = formGroup.querySelector("small")
    small.innerText=message
}
function showSuccess(input){
    const formGroup=input.parentElement
    formGroup.className="form-group success"
}