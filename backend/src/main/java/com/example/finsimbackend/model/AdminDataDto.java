package com.example.finsimbackend.model;

import java.util.List;

public class AdminDataDto {
    private List<UserAccountDto> users;
    private List<ScenarioDto> scenarios;
    private EconomicParametersDto economicParameters;

    public AdminDataDto() {
    }

    public List<UserAccountDto> getUsers() {
        return users;
    }

    public void setUsers(List<UserAccountDto> users) {
        this.users = users;
    }

    public List<ScenarioDto> getScenarios() {
        return scenarios;
    }

    public void setScenarios(List<ScenarioDto> scenarios) {
        this.scenarios = scenarios;
    }

    public EconomicParametersDto getEconomicParameters() {
        return economicParameters;
    }

    public void setEconomicParameters(EconomicParametersDto economicParameters) {
        this.economicParameters = economicParameters;
    }

    public static AdminDataDto example() {
        AdminDataDto data = new AdminDataDto();
        data.setUsers(List.of(
            new UserAccountDto("admin-1", "System Administrator", "admin@finsim.local", "ADMIN", true),
            new UserAccountDto("methodist-1", "Content Methodologist", "methodist@finsim.local", "METHODIST", true)
        ));
        data.setScenarios(List.of(
            new ScenarioDto("scenario-1", "Starter Challenge", "Базовый сценарий для новых игроков с простыми задачами.", "Easy"),
            new ScenarioDto("scenario-2", "Economic Simulation", "Углубленный сценарий с экономическими событиями и банковской системой.", "Medium")
        ));
        EconomicParametersDto params = new EconomicParametersDto();
        params.setBankInterestRate(2.5);
        params.setLoanRate(8.9);
        params.setMonthlyIncomeFactor(1.0);
        params.setEventFrequency(35.0);
        data.setEconomicParameters(params);
        return data;
    }
}
