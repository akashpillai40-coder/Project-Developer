// Given array
let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" }
];


// 1. Print developers using map
function PrintDeveloperbyMap() {
  arr.map(emp => {
    if (emp.profession === "developer") {
      console.log(emp);
    }
  });
}


// 2. Print developers using forEach
function PrintDeveloperbyForEach() {
  arr.forEach(emp => {
    if (emp.profession === "developer") {
      console.log(emp);
    }
  });
}


// 3. Add new employee
function addData() {
  let newEmployee = {
    id: 4,
    name: "susan",
    age: "20",
    profession: "intern"
  };

  arr.push(newEmployee);
  console.log(arr);
}


// 4. Remove admin
function removeAdmin() {
  arr = arr.filter(emp => emp.profession !== "admin");
  console.log(arr);
}


// 5. Concatenate arrays
function ConcatinateArray() {
  let newArr = [
    { id: 5, name: "alex", age: "22", profession: "designer" },
    { id: 6, name: "emma", age: "21", profession: "tester" },
    { id: 7, name: "liam", age: "23", profession: "manager" }
  ];

  let combined = arr.concat(newArr);
  console.log(combined);
}