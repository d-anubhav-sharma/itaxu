package com.shaan.itaxu.security;

/**
 * EncryptionService interface defines methods for encrypting and decrypting text.
 * Implementations of this interface should provide specific encryption and decryption algorithms.
 */

public interface EncryptionService {

    /**
     * Encrypts the given plaintext using the specified encryption algorithm.
     *
     * @param plaintext the text to be encrypted
     * @return the encrypted text
     */
    String encrypt(String plaintext);

    /**
     * Decrypts the given ciphertext using the specified decryption algorithm.
     *
     * @param ciphertext the text to be decrypted
     * @return the decrypted text
     */
    String decrypt(String ciphertext);

}
