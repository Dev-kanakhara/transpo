package com.transitops.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "trips")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Trip {

    @Id
    private String id;

    private String source;
    private String destination;
    private String vehicleId;
    private String vehicleName;
    private String driverId;
    private String driverName;
    private String cargoType;
    private Integer cargoWeight;   // kg
    private Integer distance;      // km
    private Integer fuelUsed;
    private Double expectedRevenue;
    private Integer estimatedFuel;
    private Double operationalCost;
    private String notes;
    private String status;         // Draft | Assigned | Dispatched | On Route | Completed | Cancelled

    // Timeline stored as JSON string — deserialized in the DTO
    @Column(columnDefinition = "TEXT")
    private String timelineJson;
}
