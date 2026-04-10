import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { BookInterface } from './interfaces/books.Interface';
import { CreateBooksDto } from './dtos/books.dto';
import { v4 as uuidv4 } from 'uuid';
import { UpdateBookDto } from './dtos/updateBooks.dto';
import { BooksEntity } from './entities/Books.entities';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm'
import { PaginationDTO } from 'src/common/dtos/pagination.dto';
import { isUUID } from 'class-validator';

@Injectable()
export class BooksService {

    constructor(
        @InjectRepository(BooksEntity)
        private readonly booksRepository: Repository<BooksEntity>
    ) { }

    private books: BookInterface[] = [{
        id: "3f9c2c8e-6a4e-4c3f-9d9e-3b7c1a6e8c01",
        titulo: "Cien años de soledad",
        autor: "Gabriel García Márquez",
        anio: 1967,
        disponible: true
    },
    {
        id: "9c1f4e2a-1b5c-4a7a-bf2b-2a7f9c6d3e11",
        titulo: "1984",
        autor: "George Orwell",
        anio: 1949,
        disponible: false
    },
    {
        id: "7d8a2c5f-3e11-4a5d-9a61-6c3d8f9b5a22",
        titulo: "Don Quijote de la Mancha",
        autor: "Miguel de Cervantes",
        anio: 1605,
        disponible: true
    },
    {
        id: "2b6f0d9e-8c44-4e8b-9f7d-1c9e6b4a7f33",
        titulo: "El principito",
        autor: "Antoine de Saint-Exupéry",
        anio: 1943,
        disponible: true
    },
    {
        id: "a5d3c7f1-0f9b-4e33-8d55-5e8c2b7a9d44",
        titulo: "Crimen y castigo",
        autor: "Fiódor Dostoyevski",
        anio: 1866,
        disponible: false
    }]


    async getAllBooks(paginationDto: PaginationDTO) {
        const { limit, offset } = paginationDto
        const books = await this.booksRepository.find({
            skip: offset,
            take: limit
        })
        return books;
    }

    async getBookById(id: string) {

        // const find = this.books.find((book)=>{
        //     if(book.id === id) return book
        // })

        // if(!find){
        //     return null;
        // }
        // return find;

        if (!isUUID(id)) {
            throw new BadRequestException(`This id is not a valid UUID`);
        }
        try {
            const findBook = await this.booksRepository.findOneBy({
                id
            })

            if(!findBook){
                throw new NotFoundException(`The book with id: ${id} was not found`)
            }
            return findBook;
        } catch (error) {
            throw new Error(error)
        }
    }
    
    async createBook(bookDto: CreateBooksDto) {
        // const id = uuidv4()
        // this.books.push({
        //     id,
        //     anio: bookDto.anio,
        //     autor: bookDto.autor,
        //     disponible: bookDto.disponible,
        //     titulo: bookDto.titulo
        // })
        // return this.books[this.books.length-1];
        const book = await this.booksRepository.create({ ...bookDto })
        const bookSaved = await this.booksRepository.save(book);
        console.log(bookSaved);
    }

    async updateBook(id: string, updateBookDto: UpdateBookDto) {
        // let foundBook: BookInterface | null = this.getBookById(id);

        // if (!foundBook) {
        //     return { message: `El libro con el id ${id} no fue encontrado` }
        // }
        // let indexToChange = 0
        // this.books.find((book, index) => {
        //     if (book.id === id) {
        //         indexToChange = index
        //     }
        // })
        // console.log(updateBookDto)
        // this.books[indexToChange] = {
        //     ...foundBook,
        //     ...updateBookDto
        // }
        // return this.books[indexToChange]
        try {
            
            const bookUpdated = await this.booksRepository.preload({
                id,
                ...updateBookDto
            })
            // await this.booksRepository.update({id}, {...updateBookDto})

            if(!bookUpdated){
                throw new BadRequestException(`The book with id: ${id} was not found`)
            }
            await this.booksRepository.save(bookUpdated);
            return bookUpdated;
        } catch (error) {
            
        }


    }

    async deleteBook(id: string) {
        // let foundBook: BookInterface | null = this.getBookById(id);
        // if (!foundBook) {
        //     return { message: `El libro con el id ${id} no fue encontrado` }
        // }

        // let indexToDelete = 0
        // this.books.find((book, index) => {
        //     if (book.id === id) {
        //         indexToDelete = index
        //     }
        // })

        // this.books.forEach((book, index) => {
        //     if (index > indexToDelete) {
        //         this.books[index - 1] = book;
        //     }
        // })

        const book = await this.getBookById(id);
        await this.booksRepository.remove(book);
        return `Has been deleted the book with id ${id}`
    }

}
