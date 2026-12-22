class User{
    constructor(username,id,password){
        this.username=username,
        this.id=id,
        this.password=password
    }

    encryptPassword(){
        return `${this.password}abc`
    }
    changeUsername(){
        return `${this.username.toLowerCase()}`
    }
}

const x=new User('Sinha',2442,'sinhaji')

console.log(x)
console.log(x.encryptPassword())
console.log(x.changeUsername())