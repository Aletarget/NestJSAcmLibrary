import { Body, Controller, Delete, Get, Param, ParseIntPipe, ParseUUIDPipe, Patch, Post, Put, ValidationPipe } from '@nestjs/common';
import { BooksService } from './books.service';
import { BooksDto } from './dtos/books.dto';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  getAllBooks(){
    return this.booksService.getAllBooks()
  }

  @Get(':id')
  getBookByID(
    @Param('id', ParseUUIDPipe) id: string
  ){
    return this.booksService.getBookById(id);
  }

  @Post()
  createBook(
    @Body() bookDto: BooksDto
  ){
    return this.booksService.createBook(bookDto)
  }


}
