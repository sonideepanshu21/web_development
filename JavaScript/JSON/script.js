const Collage = [
    {
    name: "deepanshu ",
    age: 21,
    gender : "male",
    bracnch:"cse Cy",
    projects : [{projectName : "abcd",timeline :2, role: "xyz"}]
    },
    {
    name: "Rahul",
    age: 19,
    gender : "male",
    bracnch:"cse core",
    projects : [
        {projectName : "abcd",timeline :2, role: "xyz"},
        {projectName : "efgh",timeline :2, role: "pqr"}
    ]   
    },
    {
    name: "Ritik",
    age: 21,
    gender : "male",
    bracnch:"cse core",
    projects : [
        {projectName : "abcd",timeline :2, role: "xyz"},
        {projectName : "efgh",timeline :2, role: "pqr"},
        {projectName : "efgh",timeline :2, role: "pqr"}
        
    ]   
    }
]

console.log(Collage);
Collage[1].bracnch = "cse Cy";
Collage[0].projects[0].timeline =3;
delete Collage[1].gender