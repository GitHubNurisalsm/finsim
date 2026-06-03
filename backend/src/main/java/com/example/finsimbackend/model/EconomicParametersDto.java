package com.example.finsimbackend.model;

public class EconomicParametersDto {
    private double bankInterestRate;
    private double loanRate;
    private double monthlyIncomeFactor;
    private double eventFrequency;

    public EconomicParametersDto() {
    }

    public double getBankInterestRate() {
        return bankInterestRate;
    }

    public void setBankInterestRate(double bankInterestRate) {
        this.bankInterestRate = bankInterestRate;
    }

    public double getLoanRate() {
        return loanRate;
    }

    public void setLoanRate(double loanRate) {
        this.loanRate = loanRate;
    }

    public double getMonthlyIncomeFactor() {
        return monthlyIncomeFactor;
    }

    public void setMonthlyIncomeFactor(double monthlyIncomeFactor) {
        this.monthlyIncomeFactor = monthlyIncomeFactor;
    }

    public double getEventFrequency() {
        return eventFrequency;
    }

    public void setEventFrequency(double eventFrequency) {
        this.eventFrequency = eventFrequency;
    }
}
