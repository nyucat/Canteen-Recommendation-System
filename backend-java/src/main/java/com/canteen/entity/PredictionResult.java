package com.canteen.entity;

public class PredictionResult {
    private String dishName;
    private String date;
    private Double predictValue;

    public String getDishName() { return dishName; }
    public void setDishName(String dishName) { this.dishName = dishName; }
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
    public Double getPredictValue() { return predictValue; }
    public void setPredictValue(Double predictValue) { this.predictValue = predictValue; }
}
