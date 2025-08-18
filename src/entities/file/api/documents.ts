import { TokenService } from "@entities/session/libs/token"

const API_URL = 'http://localhost:8080'

export const uploadDocs = async (files: File[]) => {
    const formData = new FormData();

    files.forEach(file => {
        formData.append('file', file); 
    });
    const res = await fetch(`${API_URL}/documents`,
        {
            method: 'POST',
            headers: {"Authorization":`Bearer ${TokenService.get()}`},
            body: formData
        }
    );
    if(!res.ok) 
        throw new Error('Error to upload docs');
    return res.json();
}

export const updateAccessBy = async (id: number) => {
    const res = await fetch(`${API_URL}/documents/${id}/access`,
        {
            method: "PATCH",
            headers: {"Authorization":`Bearer ${TokenService.get()}`},
        }
    )
    if(!res.ok)
        throw new Error("Error to update access time")
}

export const getDocBy = async (id: number) => {
    const res = await fetch(`${API_URL}/documents/${id}/report`, 
        {
            headers: {"Authorization":`Bearer ${TokenService.get()}`},
        }
    )
    if(!res.ok)
        throw new Error("Error get do by id")
    return res.json();
}

export const getPolicy = async () => {
    const res = await fetch(`${API_URL}/documents/policy`, 
        {
            headers: {"Authorization":`Bearer ${TokenService.get()}`},
        }
    )
    if(!res.ok)
        throw new Error("Error get do by id");
    return res.json();
}

export const deleteDocBy = async (id: number) => {
    const res = await fetch(`${API_URL}/documents/${id}`,
        {
            method: 'DELETE',
            headers: {"Authorization":`Bearer ${TokenService.get()}`},
        }
    );
    if(!res.ok) throw new Error('Error deleting doc');
} 
