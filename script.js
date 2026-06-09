const api_base_url = "https://6a2794774e1e783349a41c74.mockapi.io/api";

async function getUsers() { 
    const response = await fetch (`${api_base_url}/User`);
     const data = await response.json();
     console.log(data);
}

async function getUser(id) {
    const response = await fetch (`${api_base_url}/User/${id}`);
    const data = await response.json();
    console.log(data);
}
async function createUser(user) {
    const response = await fetch (`${api_base_url}/User`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
    })
    const data = await response.json();
    console.log(data);
}
const newUser = {
    name: "John Doe",
    email: "john.doe@123.com"
}
async function updateUser(id, user) {
    const response = await fetch (`${api_base_url}/User/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
    });
    const data = await response.json();
    console.log(data);
}
const updatedUser = {
    name: "Joe",
    email: "joe@123.com",
    mobile: "1234567890"
}
async function deleteUser(id) {
    const response = await fetch (`${api_base_url}/User/${id}`, {
        method: "DELETE"
    });
    const data = await response.json();
    console.log(data);
}

deleteUser(5);

// updateUser(5, updatedUser)


// createUser(newUser);

// getUser(2);
// getUsers();
