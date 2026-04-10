import { BooksEntity } from "src/books/entities/Books.entities";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";


@Entity({name: 'purchases'})
export class PurchaseEntity {

    @PrimaryGeneratedColumn('uuid')
    id_compra: string;

    @Column('int8')
    cantidad: number;

    @Column('date')
    fecha_compra: Date;

    @Column('decimal')
    valor_total: number;


    @ManyToOne(
        () => BooksEntity,
        (books) => books.id,
        {
            onDelete: 'CASCADE'
        }
    )
    @JoinColumn({name: 'book_fk'})
    book_fk: string;
}
