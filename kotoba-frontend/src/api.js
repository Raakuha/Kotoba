const API_URL = 'http://127.0.0.1:8000/api';

export function getWords(params = {}) {

    const query = new URLSearchParams(params).toString() 
    return fetch(`${API_URL}/words?${query}`).then((response) => response.json())
//   return fetch(`${API_URL}/words`).then((response) => response.json()); ini yang ambil semuaaaa, jaid kita bikin yang filter
}

export function getWord(id){
    return fetch(`${API_URL}/words/${id}`).then((response) => {
        if(response.status === 404){
            return null
        }
        return response.json();
    })
}

export function deleteWord(id) {
    return fetch(`${API_URL}/words/${id}`, {
      method: 'DELETE',
      headers: { Accept: 'application/json' },
    });
}

export function createWord(data){
    return fetch(`${API_URL}/words`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept        : 'application/json'
        }, 
        body: JSON.stringify(data),
    });
}

export function updateWord(id, data){

    return fetch(`${API_URL}/words/${id}`, {
        method: 'PUT',
        headers:{
            'Content-Type': 'application/json',
            Accept : 'application/json'
        },
        body: JSON.stringify(data)
    })
}