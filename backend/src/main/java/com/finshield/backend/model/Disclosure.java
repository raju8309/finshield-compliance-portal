package com.finshield.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Data
public class Disclosure {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String employeeName;
    private String type; 
    private String description;
    private Double amount;
    private LocalDate submissionDate;
    private String status; 
}
