import { PurchaseEntity } from "src/purchases/entities/purchase.entity";
import { Column, Entity, OneToMany, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity({name: 'users'})
export class UsersEntity{

    @PrimaryGeneratedColumn('uuid')
    user_id: string

    @Column({
        unique: true
    })
    email: string;

    @Column('text',{nullable: false})
    name: string;

    

    @Column('text', {nullable:false})
    password: string;

    @OneToMany(
        () => PurchaseEntity,
        (purchase) => purchase.user_fk,
        {
            cascade: true
        }
    )
    purchaes?: PurchaseEntity[]
}