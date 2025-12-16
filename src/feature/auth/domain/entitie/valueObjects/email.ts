export default class Email {
    value: string;

    private constructor(value: string) {
        this.value = value;
    }

    static isValid(value: string): Email {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(value)) {
            throw new Error('Invalid email');
        }
        return new Email(value);
    }
}