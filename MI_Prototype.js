const name=['Pushkar','Priyanshu','Himanshu']

const SuperHeors={
    IronMan:'Suit',
    Thor:'Stormbreaker',
    Spiderman:'Web Shooter',
    Captain:'Shield'
}

Array.prototype.lc=function(e){
    return this.map(e=>e.toLowerCase())
}

Object.prototype.printx=function(){console.log('Hello')}

SuperHeors.printx()
name.printx()

const User = {
    name: "chai",
    email: "chai@google.com"
}

const Teacher = {
    makeVideo: true,
    name:'XYZ'
}

const TeachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
}

Object.setPrototypeOf(TeachingSupport, Teacher)

console.log(TeachingSupport.name)