/* eslint-disable unicorn/filename-case */
/* eslint-disable max-len */
import type { MigrationInterface, QueryRunner } from "typeorm";

// eslint-disable-next-line @typescript-eslint/naming-convention
export class newUser1644272025382 implements MigrationInterface {
  name = "newUser1644272025382";

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Crée le type user_role_enum seulement s'il n'existe pas
    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_role_enum') THEN
          CREATE TYPE "public"."user_role_enum" AS ENUM('USER', 'ADMIN');
        END IF;
      END
      $$;
    `);

    // Crée le type user_gender_enum seulement s'il n'existe pas
    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_gender_enum') THEN
          CREATE TYPE "public"."user_gender_enum" AS ENUM('Male', 'Female');
        END IF;
      END
      $$;
    `);

    await queryRunner.query(
      'CREATE TABLE IF NOT EXISTS "user" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "first_name" character varying NOT NULL, "last_name" character varying NOT NULL, "middle_name" character varying, "email" character varying NOT NULL, "password" character varying NOT NULL, "phone" character varying NOT NULL, "birthday" TIMESTAMP NOT NULL, "role" "public"."user_role_enum" NOT NULL DEFAULT \'USER\', "address" character varying, "gender" "public"."user_gender_enum" NOT NULL DEFAULT \'Male\', "avatar" character varying, CONSTRAINT "UQ_e12875dfb3b1d92d7d7c5377e22" UNIQUE ("email"), CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY ("id"))'
    );
    await queryRunner.query(
      "CREATE TYPE \"public\".\"new_user_role_enum\" AS ENUM('USER', 'ADMIN')"
    );
    await queryRunner.query(
      "CREATE TYPE \"public\".\"new_user_gender_enum\" AS ENUM('Male', 'Female')"
    );
    await queryRunner.query(
      'CREATE TABLE IF NOT EXISTS "new_user" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "first_name" character varying NOT NULL, "last_name" character varying NOT NULL, "middle_name" character varying, "email" character varying NOT NULL, "password" character varying NOT NULL, "phone" character varying NOT NULL, "birthday" TIMESTAMP NOT NULL, "role" "public"."new_user_role_enum" NOT NULL DEFAULT \'USER\', "address" character varying, "gender" "public"."new_user_gender_enum" NOT NULL DEFAULT \'Male\', "avatar" character varying, "validation_token" integer NOT NULL, CONSTRAINT "UQ_583b1b130dce0fcb99363708b20" UNIQUE ("email"), CONSTRAINT "PK_3b49972bfaad960b1e4d58f5bb8" PRIMARY KEY ("id"))'
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE "new_user"');
    await queryRunner.query('DROP TYPE "public"."new_user_gender_enum"');
    await queryRunner.query('DROP TYPE "public"."new_user_role_enum"');
    await queryRunner.query('DROP TABLE "user"');
    await queryRunner.query('DROP TYPE "public"."user_gender_enum"');
    await queryRunner.query('DROP TYPE "public"."user_role_enum"');
  }
}
