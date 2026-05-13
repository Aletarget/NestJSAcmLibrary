import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { BookInterface } from "../interfaces/books.Interface";
import { PurchaseEntity } from "src/purchases/entities/purchase.entity";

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

    @Column('decimal',{
        nullable: true
    })
    valor: number;

    @OneToMany(
        () => PurchaseEntity,
        (purchase) => purchase.book_fk,
        {
            cascade: true
        }
    )
    purchases: PurchaseEntity[]
}