package com.canteen.entity;

public class RecommendResult {
    private String studentId;
    private String dishName;
    private Double score;

    public String getStudentId() { return studentId; }
    public void setStudentId(String studentId) { this.studentId = studentId; }
    public String getDishName() { return dishName; }
    public void setDishName(String dishName) { this.dishName = dishName; }
    public Double getScore() { return score; }
    public void setScore(Double score) { this.score = score; }
}
