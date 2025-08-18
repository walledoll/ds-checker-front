import { User } from "@entities/user/model/types";
import { TokenService } from "../libs/token";

const API_URL = 'http://localhost:8080/auth';

export const  login = async (user: Pick<User, 'email' | 'password'>): Promise<{token: string}> => {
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
    const data = await res.json();
    TokenService.set(data.token);
    return data;
}

export const register = async (user: User): Promise<{token: string}> => {
    const res  = await fetch(`${API_URL}/registration`, 
        {
            method: "POST",
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(user)
        }
    )
    if(!res.ok) 
        throw new Error(`Error to register ${user.fullName}`);
    const data = await res.json();
    TokenService.set(data.token);
    return data;
}

/*export const logout = async (): Promise<void> => {
    const res = await fetch(`${API_URL}/logout`,
        {
            method: "POST",
        }
    );
    if(!res.ok){
        throw new Error("Error to logout");
    }
}
*/

export const authMe = async (): Promise<{}> => {
    const res = await fetch(`http://localhost:8080/users/me`,
        {
            headers: {
                "Authorization": `Bearer ${TokenService.get()}`,
                'Content-Type': 'application/json'
            }
        }
    );
    if(!res.ok)
        throw new Error("Error to refresh token");
    return res.json();
}
