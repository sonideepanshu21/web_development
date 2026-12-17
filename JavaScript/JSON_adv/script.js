const ob ={
    name : "deepanshu ",
    gender : "male",
    college: "oriental",
    year: "third year",
    cgpa: 7.8



}
console.log(ob);
console.log(Object.keys(ob));
console.log(Object.values(ob));
console.log(Object.entries(ob));

const xyz =() =>{
    console.log( {...ob});
    
};
xyz();