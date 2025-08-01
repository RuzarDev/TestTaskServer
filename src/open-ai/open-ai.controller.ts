import {
  Body,
  Controller,
  Post,
} from '@nestjs/common';
import { OpenAiService } from './open-ai.service';
import {CreateOpenAiDto} from "./dto/create-open-ai.dto";

@Controller('open-ai')
export class OpenAiController {
  constructor(private readonly openAiService: OpenAiService) {}

  @Post()
  create(@Body() dto: CreateOpenAiDto) {
    return this.openAiService.create(dto);
  }

}
