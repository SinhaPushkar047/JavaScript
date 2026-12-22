function multiply5(num){
    return num*5
}

multiply5.idx=234
console.log(multiply5(6))
console.log(multiply5.idx)

function createuser(username,score){
    this.username=username
    this.score=score
}

createuser.prototype.inx=function(){this.score++}
createuser.prototype.printx=function(){console.log(`username of this user is ${this.username}`)}

const x=new createuser('Pushkar',89)
console.log(x)
x.inx()
console.log(x.score)
x.printx()