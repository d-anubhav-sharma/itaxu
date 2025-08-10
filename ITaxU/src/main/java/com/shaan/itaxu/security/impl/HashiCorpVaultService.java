package com.shaan.itaxu.security.impl;

import com.shaan.itaxu.security.VaultService;
import org.springframework.stereotype.Component;

@Component
public class HashiCorpVaultService implements VaultService {

    @Override
    public String getSecret(String key) {
        return "";
    }

    @Override
    public void refreshConnection() {

    }
}
