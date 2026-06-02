package com.example.finsimbackend.model;

public class LoanDto {
    private String id;
    private int principal;
    private int remaining;
    private int interestRate;
    private int monthlyPayment;
    private int takenAt;

    public LoanDto() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public int getPrincipal() {
        return principal;
    }

    public void setPrincipal(int principal) {
        this.principal = principal;
    }

    public int getRemaining() {
        return remaining;
    }

    public void setRemaining(int remaining) {
        this.remaining = remaining;
    }

    public int getInterestRate() {
        return interestRate;
    }

    public void setInterestRate(int interestRate) {
        this.interestRate = interestRate;
    }

    public int getMonthlyPayment() {
        return monthlyPayment;
    }

    public void setMonthlyPayment(int monthlyPayment) {
        this.monthlyPayment = monthlyPayment;
    }

    public int getTakenAt() {
        return takenAt;
    }

    public void setTakenAt(int takenAt) {
        this.takenAt = takenAt;
    }
}
