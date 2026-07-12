package com.transitops.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "drivers")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Driver {

    @Id
    private String id;

    private String name;
    private String photo;
    private String licenseNumber;
    private String licenseCategory;
    private String expiryDate;
    private Integer safetyScore;
    private Integer tripsCompleted;
    private String contact;
    private String status;         // Available | On Trip | Suspended | Off Duty | Expired License
    private String email;
}
