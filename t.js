let obj = {
  name: "boy",
  age: 20,
  gender: "male",
};

console.log(obj.age);
console.log(obj.name);

const someName = "name";
console.log(obj[someName]);

obj.school = "One school like that";
console.log(obj);

obj["place"] = "That place that nice";
console.log(obj);

const obj2 = {
  height: "20cm",
  relationship: "single",
  complection: "light",
};

const propName = "relationship";
obj = {
  ...obj,
  ...obj2,
  [propName]: "complicated",
};

console.log(obj);
