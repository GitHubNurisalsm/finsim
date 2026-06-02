package com.example.finsimbackend.model;

import java.util.List;

public class GameEventDto {
    private String id;
    private int turn;
    private String title;
    private String description;
    private int amount;
    private String category;
    private List<DecisionOptionDto> decisionOptions;
    private Boolean resolved;

    public GameEventDto() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public int getTurn() {
        return turn;
    }

    public void setTurn(int turn) {
        this.turn = turn;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public int getAmount() {
        return amount;
    }

    public void setAmount(int amount) {
        this.amount = amount;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public List<DecisionOptionDto> getDecisionOptions() {
        return decisionOptions;
    }

    public void setDecisionOptions(List<DecisionOptionDto> decisionOptions) {
        this.decisionOptions = decisionOptions;
    }

    public Boolean getResolved() {
        return resolved;
    }

    public void setResolved(Boolean resolved) {
        this.resolved = resolved;
    }
}
