import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreatePurchaseDto } from './dto/create-purchase.dto';
import { UpdatePurchaseDto } from './dto/update-purchase.dto';
import { BooksService } from 'src/books/books.service';
import { AuthService } from 'src/auth/auth.service';
import { InjectRepository } from '@nestjs/typeorm';
import { PurchaseEntity } from './entities/purchase.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PurchasesService {


  constructor(
    private readonly bookService: BooksService,
    private readonly userService: AuthService,

    @InjectRepository(PurchaseEntity)
    private readonly purchaseRepository: Repository<PurchaseEntity>
  ) {}

  async create(createPurchaseDto: CreatePurchaseDto) {
    const { book_fk, user_fk, cantidad } = createPurchaseDto;

    const book = await this.bookService.getBookById(book_fk);
    const user = await this.userService.findUser(user_fk);

    const purchase = this.purchaseRepository.create({
      book_fk: book,
      user_fk: user,
      cantidad: cantidad,
      valor_total: cantidad * book.valor,
    });
    await this.purchaseRepository.save(purchase)
    return purchase;
  }

  findAll() {
    return `This action returns all purchases`;
  }

  findOne(id: string) {
    try {
      return this.purchaseRepository.findOne({where: { id_compra: id } })
    } catch (error) {
      this.handlerErrors(error)
    }
  }

  update(id: number, updatePurchaseDto: UpdatePurchaseDto) {
    return `This action updates a #${id} purchase`;
  }

  remove(id: number) {
    return `This action removes a #${id} purchase`;
  }


  private handlerErrors(error) {
    if (error.status === 400) {
      throw new BadRequestException(error.message);
    }
    throw new InternalServerErrorException(error.message)
  }
}
