import { AppTokenPayload, ParsedToken } from "../../core/auth/interfaces/app-token";
import { jwtDecode } from 'jwt-decode';

export function parseUserData() {
    const user = localStorage.getItem('UserInfo');
    return user ? JSON.parse(user) : null;
}

export function parseToken(token: string | null | undefined): ParsedToken | null {
    if (!token) {
        return null;
    }
    const payload =  jwtDecode<AppTokenPayload>(token)
    return{
        ...payload,
        issuedAt : payload.iat !== undefined ? new Date(payload.iat * 1000) : null,
        expiresAt : payload.iat !== undefined ? new Date(payload.iat * 1000) : null
    };
}