import Tags from "./valueObjects/tags";
import Uuid from "./valueObjects/uuid";
import Email from "./valueObjects/email";
import Password from "./valueObjects/password";

export default interface User {
    id: Uuid;
    name: string;
    email: Email;
    password: Password;
    image: string;
    tags: Tags;
    constellation: string;
}