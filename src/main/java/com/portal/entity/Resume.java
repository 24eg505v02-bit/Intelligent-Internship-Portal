package com.portal.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Resume {

@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;

private String fileName;

private String filePath;

}