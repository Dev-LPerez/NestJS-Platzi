import { MigrationInterface, QueryRunner } from 'typeorm';

export class NuevasColumnasManual1772124210361 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "category" ADD "description" character varying(255)`);
    await queryRunner.query(`ALTER TABLE "category" ADD "cover_image" character varying(255)`);
    await queryRunner.query(`ALTER TABLE "posts" ALTER COLUMN "cover_image" TYPE character varying(800)`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "posts" ALTER COLUMN "cover_image" TYPE character varying(255)`);
    await queryRunner.query(`ALTER TABLE "category" DROP COLUMN "cover_image"`);
    await queryRunner.query(`ALTER TABLE "category" DROP COLUMN "description"`);
  }
}
