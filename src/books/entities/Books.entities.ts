import { Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({name: "Books"})
export class BooksEntity{

    @PrimaryGeneratedColumn('uuid')
    id: string;
    // titulo: string;
    // autor: string;
    // anio: number;
    // disponible: boolean;
}