package com.example.helloworld.model;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.Map;

public class SwipeStats {
    private Map<LocalDate, Integer> dailySwipes;
    private LocalDate registrationDate;

    public SwipeStats() {
        this.dailySwipes = new HashMap<>();
    }

    public Map<LocalDate, Integer> getDailySwipes() {
        return dailySwipes;
    }

    public void setDailySwipes(Map<LocalDate, Integer> dailySwipes) {
        this.dailySwipes = dailySwipes;
    }

    public LocalDate getRegistrationDate() {
        return registrationDate;
    }

    public void setRegistrationDate(LocalDate registrationDate) {
        this.registrationDate = registrationDate;
    }
}