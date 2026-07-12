package com.transitops.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "fuel_logs")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FuelLog {

    @Id
    private String id;

    private String vehicleId;
    private String regNumber;
    private String date;
    private Double liters;
    private Double price;          // per liter
    private Double mileage;        // km/L recorded
}
