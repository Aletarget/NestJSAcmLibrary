import { IsNumber, IsPositive, IsUUID } from "class-validator";

export class CreatePurchaseDto {

    @IsNumber()
    @IsPositive()
    cantidad: number;

    @IsUUID()
    book_fk: string;

    @IsUUID()
    user_fk: string;


}
