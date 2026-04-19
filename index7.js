
const profile ={
    name: "Adamu Abdullaziz Shuaibu",
    age: 22,
    country: "Nigeria",
    hobby: "Reading"
}

const displayProfile = (profile) => {

    console.log(`My name is ${profile.name}, I am ${profile.age} years old. I live in ${profile.country} and I enjoy ${profile.hobby}.`);
}

displayProfile(profile);
