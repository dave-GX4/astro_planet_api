import { v4 as uuidv4 } from 'uuid';
import UuidServiceRepository from "../../application/service/uuidService";

export default class UuidService implements UuidServiceRepository {
    generate(): string {
        return uuidv4();
    }
}