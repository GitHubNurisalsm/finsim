package com.example.finsimbackend.model;

import java.util.List;

public class GameStateDto {
    private ProfileDto profile;
    private int balance;
    private int totalIncome;
    private int totalExpenses;
    private List<DepositDto> deposits;
    private List<LoanDto> loans;
    private List<InvestmentDto> investments;
    private List<GameEventDto> events;
    private int turn;
    private int maxTurns;
    private boolean isGameOver;
    private String phase;

    public GameStateDto() {
    }

    public ProfileDto getProfile() {
        return profile;
    }

    public void setProfile(ProfileDto profile) {
        this.profile = profile;
    }

    public int getBalance() {
        return balance;
    }

    public void setBalance(int balance) {
        this.balance = balance;
    }

    public int getTotalIncome() {
        return totalIncome;
    }

    public void setTotalIncome(int totalIncome) {
        this.totalIncome = totalIncome;
    }

    public int getTotalExpenses() {
        return totalExpenses;
    }

    public void setTotalExpenses(int totalExpenses) {
        this.totalExpenses = totalExpenses;
    }

    public List<DepositDto> getDeposits() {
        return deposits;
    }

    public void setDeposits(List<DepositDto> deposits) {
        this.deposits = deposits;
    }

    public List<LoanDto> getLoans() {
        return loans;
    }

    public void setLoans(List<LoanDto> loans) {
        this.loans = loans;
    }

    public List<InvestmentDto> getInvestments() {
        return investments;
    }

    public void setInvestments(List<InvestmentDto> investments) {
        this.investments = investments;
    }

    public List<GameEventDto> getEvents() {
        return events;
    }

    public void setEvents(List<GameEventDto> events) {
        this.events = events;
    }

    public int getTurn() {
        return turn;
    }

    public void setTurn(int turn) {
        this.turn = turn;
    }

    public int getMaxTurns() {
        return maxTurns;
    }

    public void setMaxTurns(int maxTurns) {
        this.maxTurns = maxTurns;
    }

    public boolean getIsGameOver() {
        return isGameOver;
    }

    public void setIsGameOver(boolean gameOver) {
        isGameOver = gameOver;
    }

    public String getPhase() {
        return phase;
    }

    public void setPhase(String phase) {
        this.phase = phase;
    }

    public static GameStateDto example() {
        GameStateDto state = new GameStateDto();
        state.setProfile(ProfileDto.example());
        state.setBalance(1200);
        state.setTotalIncome(1200);
        state.setTotalExpenses(0);
        state.setDeposits(List.of());
        state.setLoans(List.of());
        state.setInvestments(List.of());
        state.setEvents(List.of());
        state.setTurn(1);
        state.setMaxTurns(12);
        state.setIsGameOver(false);
        state.setPhase("profile-select");
        return state;
    }
}
