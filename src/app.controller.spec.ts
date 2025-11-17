import { Controller, Get, Post, Put, Delete, Param, Body, Query, Headers } from '@nestjs/common';


let users = [
  { id: 1, username: 'Mohamed', email: 'mohamed@esprit.tn', status: 'active' },
  { id: 2, username: 'Sarra', email: 'sarra@esprit.tn', status: 'inactive' },
  { id: 3, username: 'Ali', email: 'ali@esprit.tn', status: 'inactive' },
  { id: 4, username: 'Eya', email: 'eya@esprit.tn', status: 'active' },
];
@Controller('users')
export class UsersController {
  @Get()
  getAllUsers(@Query('name') name: string) {
    if (name) {
      return users.filter(user => user.username === name);
    }
    return users;
  }
  @Get(':id')
  findOne(@Param('id') id: number) {
 
    return users.find(user => user.id === Number (id));
  }
  @Post()
  create(@Headers('authorization') auth: string, @Body() data){
    console.log(auth);
    const newUser = {
      id: users.length + 1,
      ...data,
    };
    users.push(data);
    return data;  
  } 
}
