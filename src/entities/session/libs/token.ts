const TOKEN_KEY = 'authToken';

export class TokenService{
    static get(): null | string{
        return localStorage.getItem(TOKEN_KEY);
    } 
    static set(token: string){
        localStorage.setItem(TOKEN_KEY, token);
    }
    static remove(){
        localStorage.removeItem(TOKEN_KEY);
    }
    static getAuthHeader(): string | null{
        const token = TokenService.get();
        if(!token)
            return null;
        return `Bearer ${token}`;
    }
}