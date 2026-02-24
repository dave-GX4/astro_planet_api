import Email from "./valueObjects/email";
import Password from "./valueObjects/password";
import Uuid from "./valueObjects/uuid";

export default interface User {
    id: Uuid;
    name: string;
    email: Email;
    password: Password;
}