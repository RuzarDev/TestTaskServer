import { Injectable } from '@nestjs/common';
import { postToOpenAi } from './helprers/PostToOpenAi';
import {CreateOpenAiDto} from "./dto/create-open-ai.dto";
@Injectable()
export class OpenAiService {
  async create({ prompt }: CreateOpenAiDto) {
    return await postToOpenAi({ prompt });
  }
}
