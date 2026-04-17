import { UserEntity } from "src/auth/entities/users.entity";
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
        () => UserEntity,
        (user) => user.user_id,
        {
            onDelete: 'CASCADE',
        }
    )
    @JoinColumn({name: 'user_fk'})
    user_fk: UserEntity


    @BeforeInsert()
    createDate(){
        this.fecha_compra = new Date(Date.now())
    }
}
