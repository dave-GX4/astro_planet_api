import InvalidError from "../../errors/invalidError";

export default class Uuid {
    value: string;

    private constructor(value: string) {
        this.value = value;
    }

    public static validate(value: string): Uuid {
        const regex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
        if (!regex.test(value)) {
            throw new InvalidError('Invalid UUID');
        }

        return new Uuid(value);
    }

    public getValue(): string {
        return this.value;
    }
}