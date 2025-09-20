let myHeroes=["thor",'spiderman']
let dcHeroes=['batman','flash','superman']

let heroespower={
    thor:"hammer",
    spiderman:"sling",


}
Object.prototype.hitesh=function(){
    console.log("hitesh is present in all objects")
}
console.log(myHeroes.hitesh())
console.log(heroespower.hitesh());

Array.prototype.heyHitesh=function(){
    console.log("hitesh says hi")
}
console.log(myHeroes.heyHitesh())
//console.log(heroespower.heyHitesh());//error because we have injected the property only in arrray and not in object.



