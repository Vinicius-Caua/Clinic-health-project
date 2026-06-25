import type { IEmail } from "./interfaces/IEmail.js";
import { ROLE } from "./../constants/role-constant.js"

export class User {
    readonly email: IEmail; 
    readonly name: string;
    readonly age: number;
    readonly login: string;
    readonly password: string;
    readonly role = typeof ROLE.USER;

    constructor() {
        
    }
}