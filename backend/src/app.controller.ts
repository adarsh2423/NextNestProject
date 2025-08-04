import { Controller, Body, Post } from '@nestjs/common';

interface user{
  name: string;
  city: string;
}

@Controller()
export class AppController {
  @Post('hello')
  getHello(@Body() body:user): string {
    const {name,city} = body;
    return "Hello " + name + " from " + city + "!";
  }
}
