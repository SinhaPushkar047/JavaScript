new Promise(function(resolve,reject){
    setTimeout(() => {
        console.log('Async task is completed')
        resolve()
    }, 1000);
}).then(function(){
    console.log('Promise consumed')
})


new Promise((resolve,reject)=>{
    setTimeout(function(){
        resolve({username:'Pushkar',email:'sinhapushkar@gmail.com'})
    },1000)
}).then(function(user){
    console.log(user.username)
})

new Promise((resolve,reject)=>{
    setTimeout(function(){
        let error=true;
        if(!error){
            resolve('Passed')
        }
        else{
            reject('Failed')
        }
    },1000)
}).then(function(e){
    console.log(e)
}).catch(function(e){
    console.log(e)
}).finally(()=>{
    console.log('Completed')
})

// *******************************using then and catch **************************
const pr= new Promise(function(resolve,reject){
    const error=false
    if(!error){
        resolve({username:'Javascript',password:'123',isloggedIn:'Yes'})
    }
    else{
        reject('Error')
    }
}).then(function(user){
    console.log(user.username)
    return user
}).then(function(user){
    console.log(user.password)
    return user
}).catch((error)=>{
    console.log(error)
})
//in then and catch we do chaining one then will execute thereafter other then will work 
// ************************************using aync and await******************************

async function consumepr(){
    try{
        const resposne=await pr
        console.log(resposne)
    }
    catch(error){
        console.log(error)
    }
}

consumepr()