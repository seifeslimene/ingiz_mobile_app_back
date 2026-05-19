import bcrypt from 'bcrypt';
import { webcrypto } from 'crypto';

import { ACCOUNT_PREFIX } from '@constants';

import type { Optional } from '../types';

const crypto = webcrypto as unknown as Crypto;

export class UtilsProvider {
  /**
   * generate hash from password or string
   * @param {string} password
   * @returns {string}
   */
  static generateHash(password: string): string {
    return bcrypt.hashSync(password, 10);
  }

  static generateAccountId(): string {
    const random = crypto.getRandomValues(new Uint8Array(5));

    return `${ACCOUNT_PREFIX}${random.join('')}`;
  }

  /**
   * validate text with hash
   * @param {string} password
   * @param {string} hash
   * @returns {Promise<boolean>}
   */
  static validateHash(
    password: Optional<string>,
    hash: Optional<string>,
  ): Promise<boolean> {
    if (!password || !hash) {
      return Promise.resolve(false);
    }

    return bcrypt.compare(password, hash);
  }

  static getVariableName<TResult>(getVar: () => TResult): string {
    const m = /\(\)=>(.*)/.exec(
      getVar.toString().replace(/(\r\n|\n|\r|\s)/gm, ''),
    );

    if (!m) {
      throw new Error(
        "The function does not contain a statement matching 'return variableName;'",
      );
    }

    const fullMemberName = m[1];

    const memberParts = fullMemberName.split('.');

    return memberParts[memberParts.length - 1];
  }

  static dateToString(date: Date): string {
    return date
      .toISOString()
      .replace(/T.*$/, '')
      .split('-')
      .reverse()
      .join('-');
  }
}
