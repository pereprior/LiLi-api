import { createParamDecorator } from '@nestjs/common';

import { CookieWriterPipe } from '#src/auth/pipes/cookie-writer.pipe.js';

const response = createParamDecorator(
  (_data: unknown, context): { response: unknown } => ({
    response: context.switchToHttp().getResponse<unknown>(),
  }),
);

export const ResponseCookies = (): ParameterDecorator =>
  response(CookieWriterPipe);
