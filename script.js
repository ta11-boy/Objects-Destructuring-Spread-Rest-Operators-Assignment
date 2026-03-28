const user = {
  firstName: "Munir",
  lastName: "Bobi",
  age: 20,
  hobbies: ["coding", "gaming"],
  address: {
    street: "No 12 Admiralty Way",
    city: "Lagos",
    country: "Nigeria"
  },

  getFullName: function () {
    return this.firstName + " " + this.lastName;
  },

  incrementAge: function () {
    this.age = this.age + 1;
    return this.age;
  },

  addHobby: function (hobby) {
    this.hobbies.push(hobby);
    return this.hobbies;
  },

  getAddress: function () {
    return this.address.street + ", " + this.address.city + ", " + this.address.country;
  }
};

console.log(user.getFullName());
console.log(user.incrementAge());
console.log(user.addHobby("reading"));
console.log(user.getAddress());

const firstName = user.firstName;
const lastName = user.lastName;
console.log(firstName, lastName);

const { age } = user;
console.log(age);

const { firstName: fName } = user;
console.log(fName);

const { profession = "student" } = user;
console.log(profession);

const [hobby1, hobby2, hobby3 = "none"] = user.hobbies;
console.log(hobby1, hobby2, hobby3);

const {
  address: { city, country }
} = user;
console.log(city, country);

function showUserInfo({ firstName, age }) {
  console.log(firstName + " is " + age + " years old");
}

showUserInfo(user);

const newUser = { ...user, gender: "male" };
console.log(newUser);

const copiedHobbies = [...user.hobbies];
console.log(copiedHobbies);

const newHobbies = ["football", "music"];
const allHobbies = [...user.hobbies, ...newHobbies];
console.log(allHobbies);