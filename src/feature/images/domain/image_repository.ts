import Image from "./entitie/image";

export default interface ImageRepository{
    save(image: Image): Promise<void>;
    getAll(): Promise<Image[]>; 
}