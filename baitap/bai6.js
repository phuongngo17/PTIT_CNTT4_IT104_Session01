createUsers = (name, age, role) => {
    if (!age) {
        age = 18;
    }
    if (!role) {
        role = "users";
    }
    console.log(`Name: ${name}, Age: ${age},Role:${role}`);
}
createUsers("Dev");
createUsers("Alice", 25, "admin");