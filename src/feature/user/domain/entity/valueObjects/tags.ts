import InvalidError from "../../errors/invalidError";

export default class Tags {
    private readonly value: string[];

    private constructor(value: string[]) {
        this.value = value;
    }

    public static validated(tags: string[] | null | undefined): Tags {
        
        const safeTags = tags ?? []; 

        if (!Array.isArray(safeTags)) {
             throw new InvalidError("El formato de los tags es inválido.");
        }

        if (safeTags.length > 3) {
            throw new InvalidError("No puedes tener más de 3 tags.");
        }
        
        return new Tags(safeTags);
    }

    public getValue(): string[] {
        return this.value;
    }
}