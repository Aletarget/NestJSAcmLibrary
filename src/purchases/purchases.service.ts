import { BadRequestException, Injectable } from '@nestjs/common';
import { CreatePurchaseDto } from './dto/create-purchase.dto';
import { UpdatePurchaseDto } from './dto/update-purchase.dto';
import { BooksService } from 'src/books/books.service';
import { InjectRepository } from '@nestjs/typeorm';
import { PurchaseEntity } from './entities/purchase.entity';
import { Repository } from 'typeorm';
import { AuthService } from 'src/auth/auth.service';

@Injectable()
export class PurchasesService {



  constructor(
    private readonly bookService: BooksService,
    private readonly userService: AuthService,
    @InjectRepository(PurchaseEntity)
    private readonly purchasesRepository: Repository<PurchaseEntity>
  ){}





  async create(createPurchaseDto: CreatePurchaseDto) {

    const {book_fk,cantidad,user_fk} = createPurchaseDto;

    const book = await this.bookService.getBookById(book_fk);
    const user = await this.userService.findUser(user_fk);
    const purchaseToSave = this.purchasesRepository.create({
      book_fk: book,
      cantidad,
      // fecha_compra: new Date(Date.now()),
      valor_total: cantidad*book.valor,
      user_fk: user
    });
    try {
      await this.purchasesRepository.save(purchaseToSave);
    } catch (error) {
      this.handlerErrors(error)
    }
    return purchaseToSave;
  }

  findAll() {
    return `This action returns all purchases`;
  }

  async findOne(id: string) {
    return await this.purchasesRepository.findOne({relations:{book_fk: true, user_fk: true}, where: {id_compra:id}})
  }

  update(id: number, updatePurchaseDto: UpdatePurchaseDto) {
    return `This action updates a #${id} purchase`;
  }

  remove(id: number) {
    return `This action removes a #${id} purchase`;
  }



  private handlerErrors(error){
    if(error.status === 400){
      throw new BadRequestException(error.message)
    }
    throw new BadRequestException(error.message)
  }
}
