import { UsersEntity } from "src/auth/entities/Users.entities";
import { BooksEntity } from "src/books/entities/Books.entities";
import { BeforeInsert, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";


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
            onDelete: 'CASCADE',
            // eager: true
        }
    )
    @JoinColumn({name: 'book_fk'})
    book_fk: BooksEntity;

    @ManyToOne(
        () => UsersEntity,
        (user) => user.user_id,{
            onDelete: 'CASCADE',
        }
    )
    @JoinColumn({name: 'user_fk'})
    user_fk: UsersEntity;


    @BeforeInsert()
    createDateBeforeCreate(){
        this.fecha_compra = new Date(Date.now());
    }
}
