/*1
function getPosts(callback) {
    let XMLHttpRequest = require('xmlhttprequest').XMLHttpRequest;
    let xhr = new XMLHttpRequest();
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/posts');
    xhr.onload = () => {
        if (xhr.status === 200) {
            let posts = JSON.parse(xhr.responseText);
            callback(null, posts);
        } else {
            callback(`Ошибка: ${xhr.status}`);
        }
    };
    xhr.onerror = () => {
        callback('Ошибка сети');
    };
    xhr.send();
}

getPosts((err, posts) => {
    if (err) {
        console.error(err);
    } else {
        posts.sort((a, b) => b.title.length - a.title.length);
        console.log(posts);
    }
});*/
//2
/*function getComments(callback) {
    let XMLHttpRequest = require('xmlhttprequest').XMLHttpRequest;
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/comments');
    xhr.onload = () => {
        if (xhr.status === 200) {
            const comments = JSON.parse(xhr.responseText);
            callback(null, comments);
        } else {
            callback(`Ошибка: ${xhr.status}`);
        }
    };
    xhr.onerror = () => {
        callback('Ошибка сети');
    };
    xhr.send();
}

getComments((err, comments) => {
    if (err) {
        console.error(err);
    } else {
        comments.sort((a, b) => a.name.localeCompare(b.name));
        console.log(comments);
    }
}); */
//3
/*function getUsers() {
    return fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json()); 
}
getUsers()
    .then(users => {
        
        const filteredUsers = users.map(user => ({
            id: user.id,
            name: user.name,
            username: user.username,
            email: user.email,
            phone: user.phone
        }));
        console.log(filteredUsers);
    })
    .catch(error => {
        console.error('Ошибка:', error);
    });*/
//4
/*fetch('https://jsonplaceholder.typicode.com/todos')
    .then(response => response.json()) // преобразуем ответ в JSON
    .then(todos => {
        // фильтруем только те, где completed ложно или falsy
        const incompleteTodos = todos.filter(todo => !todo.completed);
        console.log(incompleteTodos);
    })
    .catch(error => {
        console.error('Ошибка:', error);
    });*/
//1.2
async function getSortedPosts() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const posts = await response.json();

    
        const sortedPosts = posts.sort((a, b) => b.title.length - a.title.length);
        console.log(sortedPosts);
    } catch (error) {
        console.error('Ошибка:', error);
    }
}


getSortedPosts();
//2.2
async function getSortedComments() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/comments');
        const comments = await response.json();

        
        const sortedComments = comments.sort((a, b) => {
            if (a.name < b.name) return -1;
            if (a.name > b.name) return 1;
            return 0;
        });
        console.log(sortedComments);
    } catch (error) {
        console.error('Ошибка:', error);
    }
}

getSortedComments();
//3.2
async function fetchAndFilterUsers() {
    try {
        
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await response.json();
        const filteredUsers = users.map(user => ({
            id: user.id,
            name: user.name,
            username: user.username,
            email: user.email,
            phone: user.phone
        }));
        console.log(filteredUsers);
    } catch (error) {
        console.error('Ошибка при получении данных:', error);
    }
}
fetchAndFilterUsers();
//4.2
async function getIncompleteTodos() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos');
        const todos = await response.json();
        const incompleteTodos = todos.filter(todo => !todo.completed);
        console.log(incompleteTodos);
    } catch (error) {
        console.error('Ошибка:', error);
    }
}

getIncompleteTodos();