import Email from "./valueObjects/email";
import Uuid from "./valueObjects/uuid";

export default interface User {
    id: Uuid;
    name: string;
    email: Email;
    password: string;
}