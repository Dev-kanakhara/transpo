package com.transitops.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "vehicles")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Vehicle {

    @Id
    private String id;

    private String name;
    private String regNumber;
    private String model;
    private String type;
    private Integer capacity;      // kg
    private Double acqCost;
    private String purchaseDate;
    private String fuelType;
    private Integer odometer;
    private Integer fuelLevel;     // %
    private Double mileage;        // km/L
    private String status;         // Available | On Trip | Maintenance | Retired
    private String image;
    private String region;
    private String currentDriver;

    // Documents stored as flat columns (avoids nested JSON complexity)
    private String docInsurance;
    private String docInsuranceExpiry;
    private String docFitnessCert;
    private String docFitnessExpiry;
}
