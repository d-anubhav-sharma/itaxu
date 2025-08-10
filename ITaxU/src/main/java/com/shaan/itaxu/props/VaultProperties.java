package com.shaan.itaxu.props;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

/**
 * Properties for configuring the Vault service.
 * This class is used to bind properties from application configuration files.
 */
@Component
@ConfigurationProperties(prefix = "itaxu.vault")
public class VaultProperties {
}
