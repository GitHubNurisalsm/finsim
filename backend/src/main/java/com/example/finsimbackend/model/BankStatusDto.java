package com.example.finsimbackend.model;

public class BankStatusDto {
    private boolean connected;
    private String provider;
    private String version;

    public BankStatusDto() {
    }

    public boolean getConnected() {
        return connected;
    }

    public void setConnected(boolean connected) {
        this.connected = connected;
    }

    public String getProvider() {
        return provider;
    }

    public void setProvider(String provider) {
        this.provider = provider;
    }

    public String getVersion() {
        return version;
    }

    public void setVersion(String version) {
        this.version = version;
    }

    public static BankStatusDto example() {
        BankStatusDto status = new BankStatusDto();
        status.setConnected(true);
        status.setProvider("Simulated Bank API");
        status.setVersion("1.0.0");
        return status;
    }
}
