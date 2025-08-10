package com.shaan.itaxu.security;

public interface VaultService {
    /**
     * Retrieves a secret value from the vault.
     *
     * @param key the key for the secret
     * @return the secret value as a String
     */
    String getSecret(String key);

    /**
     * Refreshes the connection to the vault.
     * This method can be used to re-establish the connection
     * or to reload the configuration if necessary.
     */
    void refreshConnection();
}
