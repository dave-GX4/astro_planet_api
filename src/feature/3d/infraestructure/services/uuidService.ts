import { v4 as uuidv4 } from 'uuid';
import UuidServices from '../../application/services/uuidServices';

export default class UuidService implements UuidServices {
    async generate(): Promise<string> {
        return uuidv4();
    }
}