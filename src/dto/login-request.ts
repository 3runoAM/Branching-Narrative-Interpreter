import { prop, required } from '@rxweb/reactive-form-validators';

export class LoginRequest {
    @prop()
    @required()
    email: string;

    @prop()
    @required()
    password: string;
}
