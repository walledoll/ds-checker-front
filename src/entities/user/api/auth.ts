import { User } from "../model/types";

const API_URL = '?';

export const  login = async (user: Pick<User, 'email' | 'password'>): Promise<Pick<User, 'email' | 'password'>> => {
    const res = await fetch(`${API_URL}/login`,
        {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(user)
        }
    )
    if(!res.ok){
        throw new Error(`Error to login ${user.email}`);
    }
    return res.json();
}

export const register = async (user: User): Promise<User> => {
    const res  = await fetch(`${API_URL}/register`, 
        {
            method: "POST",
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(user)
        }
    )
    if(!res.ok) 
        throw new Error(`Error to register ${user.name}`);
    return res.json();
}

export const logout = async (): Promise<void> => {
    const res = await fetch(`${API_URL}/logout`,
        {
            method: "POST",
        }
    );
    if(!res.ok){
        throw new Error("Error to logout");
    }
}

export const refresh = async (): Promise<{message: string}> => {
    const res = await fetch(`${API_URL}/refresh`);
    if(!res.ok)
        throw new Error("Error to refresh token");
    return res.json();
}