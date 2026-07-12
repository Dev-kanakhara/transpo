package com.transitops.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "maintenance")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Maintenance {

    @Id
    private String id;

    private String vehicleId;
    private String vehicleName;
    private String issue;
    private String priority;       // High | Medium | Low
    private String mechanic;
    private Double estimatedCost;
    private Double spentCost;
    private String dueDate;
    private String status;         // Scheduled | In Progress | Completed
    private String notes;

    @Column(columnDefinition = "TEXT")
    private String timelineJson;   // JSON array

    @Column(columnDefinition = "TEXT")
    private String partsJson;      // JSON array
}
