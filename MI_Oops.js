const usser={
    username:'SinhaPushkar047',
    password:'123',
    domain:'AI Engineer',
    getUserDetail:function(){
        console.log(this.username)
        return 'username printed successfully'
    }
}

console.log(usser.getUserDetail())

function user(username,password,domain){
    this.username=username
    this.password=password
    this.domain=domain

    return this
}

const x=new user('James','1223','SDE')
const y=new user('Thomas','123','SDE69')

console.log(x)
console.log(y)