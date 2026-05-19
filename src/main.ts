import {
  ClassSerializerInterceptor,
  HttpStatus,
  UnprocessableEntityException,
  ValidationPipe,
} from "@nestjs/common";
import { NestFactory, Reflector } from "@nestjs/core";
import type { NestExpressApplication } from "@nestjs/platform-express";
import { ExpressAdapter } from "@nestjs/platform-express";
import compression from "compression";
import RateLimit from "express-rate-limit";
import * as fs from "fs";
import helmet from "helmet";
import morgan from "morgan";
import {
  initializeTransactionalContext,
  patchTypeORMRepositoryWithBaseRepository,
} from "typeorm-transactional-cls-hooked";

import { HttpExceptionFilter } from "./filters/bad-request.filter";
import { QueryFailedFilter } from "./filters/query-failed.filter";
import { ApiConfigService } from "./shared/services/api-config.service";
import { SharedModule } from "./shared/shared.module";
import { AppModule } from "./app.module";
import { setupSwagger } from "./setup-swagger";

export async function bootstrap(): Promise<NestExpressApplication> {
  initializeTransactionalContext();
  patchTypeORMRepositoryWithBaseRepository();
  const app = await NestFactory.create<NestExpressApplication>(
    AppModule
    // new ExpressAdapter(),
    // {
    //   cors: true,
    //   httpsOptions: {
    //     // key: fs.readFileSync('../dev-cert/server-key.pem'),
    //     // cert: fs.readFileSync('../dev-cert/server-cert.pem'),
    //     // ca: fs.readFileSync(__dirname + '/../api.ingiz.io/ca_bundle.crt'),
    //     // key: fs.readFileSync(__dirname + '/../api.ingiz.io/private.key'),
    //     // cert: fs.readFileSync(__dirname + '/../api.ingiz.io/certificate.crt'),
    //   },
    // },
  );
  // app.enable('trust proxy'); // only if you're behind a reverse proxy (Heroku, Bluemix, AWS ELB, Nginx, etc)
  app.use(helmet());
  app.use(
    RateLimit({
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 100, // limit each IP to 100 requests per windowMs
    })
  );
  app.use(compression());
  app.use(morgan("combined"));
  app.enableVersioning();

  const reflector = app.get(Reflector);

  app.useGlobalFilters(
    new HttpExceptionFilter(reflector),
    new QueryFailedFilter(reflector)
  );

  app.useGlobalInterceptors(new ClassSerializerInterceptor(reflector));

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
      transform: true,
      dismissDefaultMessages: true,
      exceptionFactory: (errors) => new UnprocessableEntityException(errors),
    })
  );

  const configService = app.select(SharedModule).get(ApiConfigService);

  if (configService.documentationEnabled) {
    setupSwagger(app);
  }

  const port = configService.appConfig.port;
  await app.listen(port);

  console.info(`Server Running On Port ${port}`);

  return app;
}

void bootstrap();
