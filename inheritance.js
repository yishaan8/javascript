const User={
    name:"top name",
    email:"top@gmail.com"
}
const Teacher={
    makeVideos:true
}
const TeachingSupport={
    isAvailable:true
}
const TAAssistant={
    makeAssignment:"js assignment",
    fulltime:true,
   // __proto__:TeachingSupport//old way of inheritance
}
//console.log(TAAssistant.isAvailable)// we have inherited the properties of teaching support in TAAssistant

//new way
Object.setPrototypeOf(TeachingSupport,Teacher)
console.log(TeachingSupport.makeVideos)// we have inherited the properties of teacher in teachingsupport

