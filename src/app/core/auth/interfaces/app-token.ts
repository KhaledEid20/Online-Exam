import { JwtPayload } from "jwt-decode";


export interface AppTokenPayload extends JwtPayload {
    userId: string;
    role: string;
}

export interface ParsedToken extends AppTokenPayload {
    issuedAt: Date | null;
    expiresAt: Date | null;
}