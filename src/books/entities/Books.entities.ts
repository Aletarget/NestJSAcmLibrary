import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { BookInterface } from "../interfaces/books.Interface";

@Entity({name: "books"})
export class BooksEntity implements BookInterface{

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('text')
    titulo: string;


    @Column('text')
    autor: string;

    @Column('int8')
    anio: number;

    @Column('boolean')
    disponible: boolean;
}