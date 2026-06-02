package com.example.finsimbackend.model;

public class DepositDto {
    private String id;
    private int amount;
    private int interestRate;
    private int openedAt;

    public DepositDto() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public int getAmount() {
        return amount;
    }

    public void setAmount(int amount) {
        this.amount = amount;
    }

    public int getInterestRate() {
        return interestRate;
    }

    public void setInterestRate(int interestRate) {
        this.interestRate = interestRate;
    }

    public int getOpenedAt() {
        return openedAt;
    }

    public void setOpenedAt(int openedAt) {
        this.openedAt = openedAt;
    }
}
