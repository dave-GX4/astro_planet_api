import UuidServices from "../../application/service/uuidServices";
import { v4 as uuidv4 } from 'uuid';

export default class UuidService implements UuidServices {
    async generate(): Promise<string> {
        return uuidv4();
    }
}