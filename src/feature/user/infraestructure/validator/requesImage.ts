import { IsNotEmpty, IsString, IsUrl } from "class-validator";

export default class RequestImage {
    @IsString()
    @IsNotEmpty()
    @IsUrl()
    image!: string;
}
