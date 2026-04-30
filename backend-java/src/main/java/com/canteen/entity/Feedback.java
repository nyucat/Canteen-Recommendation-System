package com.canteen.entity;

public class Feedback {
    private Long id;
    private String studentId;
    private String dishName;
    private Integer score;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getStudentId() { return studentId; }
    public void setStudentId(String studentId) { this.studentId = studentId; }
    public String getDishName() { return dishName; }
    public void setDishName(String dishName) { this.dishName = dishName; }
    public Integer getScore() { return score; }
    public void setScore(Integer score) { this.score = score; }
}
