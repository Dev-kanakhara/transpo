package com.transitops.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "expenses")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Expense {

    @Id
    private String id;

    private String type;           // Fuel | Maintenance | Toll | Insurance | etc.
    private String category;
    private Double amount;
    private String vehicleId;
    private String vehicleName;
    private String date;
    private String notes;
}
