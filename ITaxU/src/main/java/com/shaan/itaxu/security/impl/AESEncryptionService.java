package com.shaan.itaxu.security.impl;

import com.shaan.itaxu.security.EncryptionService;
import com.shaan.itaxu.security.VaultService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Component;

import javax.crypto.*;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import java.security.InvalidAlgorithmParameterException;
import java.security.InvalidKeyException;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.util.Base64;

@Component
@AllArgsConstructor
public class AESEncryptionService implements EncryptionService {

    private static final int IV_SIZE = 64;
    private static final int TAG_SIZE = 128;
    private final VaultService vaultService;

    @Override
    public String encrypt(String plaintext) {
        return encryptWithAES(plaintext, vaultService.getSecret("encryptionKey"));
    }

    @Override
    public String decrypt(String ciphertext) {
        return decryptWithAES(ciphertext, vaultService.getSecret("encryptionKey"));
    }

    private SecretKey getSecretKey(String secretKeyBase64) {
        byte[] decodedKey = Base64.getDecoder().decode(secretKeyBase64);
        return new SecretKeySpec(decodedKey, "AES");
    }

    private String encryptWithAES(String plaintext, String secretKeyBase64) {
        try {
            SecretKey secretKey = getSecretKey(secretKeyBase64);
            return encryptWithAES(plaintext, secretKey);
        } catch (Exception e) {
            throw new RuntimeException("Encryption failed", e);
        }
    }

    private String encryptWithAES(String plaintext, SecretKey secretKey) throws
            IllegalBlockSizeException, BadPaddingException, NoSuchPaddingException, NoSuchAlgorithmException,
            InvalidAlgorithmParameterException, InvalidKeyException {
        byte[] iv = new byte[IV_SIZE];
        SecureRandom secureRandom = new SecureRandom();
        secureRandom.nextBytes(iv);

        Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
        GCMParameterSpec parameterSpec = new GCMParameterSpec(TAG_SIZE, iv);
        cipher.init(Cipher.ENCRYPT_MODE, secretKey, parameterSpec);

        byte[] ciphertext = cipher.doFinal(plaintext.getBytes());

        // Concatenate IV and ciphertext
        byte[] encrypted = new byte[iv.length + ciphertext.length];
        System.arraycopy(iv, 0, encrypted, 0, iv.length);
        System.arraycopy(ciphertext, 0, encrypted, iv.length, ciphertext.length);
        return Base64.getEncoder().encodeToString(encrypted);
    }

    private String decryptWithAES(String encryptedBase64, String secretKeyBase64) {
        try {
            SecretKey secretKey = getSecretKey(secretKeyBase64);
            return decryptWithAES(encryptedBase64, secretKey);
        } catch (Exception e) {
            throw new RuntimeException("Decryption failed", e);
        }
    }

    private String decryptWithAES(String encryptedBase64, SecretKey key) throws
            IllegalBlockSizeException, BadPaddingException, NoSuchPaddingException, NoSuchAlgorithmException,
            InvalidAlgorithmParameterException, InvalidKeyException {
        byte[] encrypted = Base64.getDecoder().decode(encryptedBase64);

        byte[] iv = new byte[IV_SIZE];
        byte[] ciphertext = new byte[encrypted.length - IV_SIZE];
        System.arraycopy(encrypted, 0, iv, 0, IV_SIZE);
        System.arraycopy(encrypted, IV_SIZE, ciphertext, 0, ciphertext.length);

        Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
        GCMParameterSpec parameterSpec = new GCMParameterSpec(TAG_SIZE, iv);
        cipher.init(Cipher.DECRYPT_MODE, key, parameterSpec);

        byte[] decrypted = cipher.doFinal(ciphertext);
        return new String(decrypted);
    }
}
