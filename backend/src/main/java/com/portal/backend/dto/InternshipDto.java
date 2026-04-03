package com.portal.backend.dto;

import lombok.Data;

@Data
public class InternshipDto {
    private String title;
    private String company;
    private String location;
    private String salary;
    private String description;
    private Long recruiterId;
}
