package com.canteen.dto;

public class RecommendRequestDTO {
    private String studentId;
    private String budget;
    private String taste;

    public String getStudentId() { return studentId; }
    public void setStudentId(String studentId) { this.studentId = studentId; }
    public String getBudget() { return budget; }
    public void setBudget(String budget) { this.budget = budget; }
    public String getTaste() { return taste; }
    public void setTaste(String taste) { this.taste = taste; }
}
