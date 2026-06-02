package com.example.finsimbackend.model;

public class ProfileDto {
    private String type;
    private String label;
    private String description;
    private int initialBalance;
    private int monthlySalary;
    private int monthlyRent;
    private int monthlyFood;

    public ProfileDto() {
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getLabel() {
        return label;
    }

    public void setLabel(String label) {
        this.label = label;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public int getInitialBalance() {
        return initialBalance;
    }

    public void setInitialBalance(int initialBalance) {
        this.initialBalance = initialBalance;
    }

    public int getMonthlySalary() {
        return monthlySalary;
    }

    public void setMonthlySalary(int monthlySalary) {
        this.monthlySalary = monthlySalary;
    }

    public int getMonthlyRent() {
        return monthlyRent;
    }

    public void setMonthlyRent(int monthlyRent) {
        this.monthlyRent = monthlyRent;
    }

    public int getMonthlyFood() {
        return monthlyFood;
    }

    public void setMonthlyFood(int monthlyFood) {
        this.monthlyFood = monthlyFood;
    }

    public static ProfileDto example() {
        ProfileDto profile = new ProfileDto();
        profile.setType("student");
        profile.setLabel("Student");
        profile.setDescription("Low income from part-time work, but also lower expenses. Living in a dorm with a tight budget.");
        profile.setInitialBalance(500);
        profile.setMonthlySalary(800);
        profile.setMonthlyRent(200);
        profile.setMonthlyFood(150);
        return profile;
    }
}
