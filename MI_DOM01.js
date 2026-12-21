document//load all the documents

document.baseURI //will give you the base URI of the webpage

document.links //will give you all the links on the webpage and will return html collection
document.links[3] //fetch the 4th links present in that html collections

console.log(document.getElementById('pageContent')) // will give that element by ID

document.getElementById('pageContent').innerHTML='Pushkar' // will remove all the inside html in that element and will replace it with the given one

