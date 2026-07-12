package com.transitops.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "notifications")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Notification {

    @Id
    private String id;

    private String type;
    private String text;
    private Boolean isRead;
    private String time;
    private String severity;       // danger | warning | success | info
}
