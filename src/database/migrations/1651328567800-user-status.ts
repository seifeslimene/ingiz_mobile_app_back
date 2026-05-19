// import {MigrationInterface, QueryRunner} from "typeorm";

// export class userStatus1651328567800 implements MigrationInterface {
//     name = 'userStatus1651328567800'

//     public async up(queryRunner: QueryRunner): Promise<void> {
//         await queryRunner.query(`CREATE TYPE "public"."user_status_enum" AS ENUM('PENDING', 'IN_PROGRESS')`);
//         await queryRunner.query(`ALTER TABLE "user" ADD "status" "public"."user_status_enum" NOT NULL DEFAULT 'PENDING'`);
//     }

//     public async down(queryRunner: QueryRunner): Promise<void> {
//         await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "status"`);
//         await queryRunner.query(`DROP TYPE "public"."user_status_enum"`);
//     }

// }
