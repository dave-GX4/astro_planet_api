import { IsNotEmpty, IsString } from "class-validator";

export default class RequestId {
    @IsString()
    @IsNotEmpty()
    id!: string;
}