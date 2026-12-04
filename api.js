const API_URL= "https://jsonplaceholder.typicode.com/todos?_limit=10";

export async function getTasks() {

    const response = await fetch(API_URL);

    const data = await response.json();

    return data;
    
}