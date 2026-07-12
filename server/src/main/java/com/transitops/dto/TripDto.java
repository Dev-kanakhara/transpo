package com.transitops.dto;

import com.transitops.entity.Trip;
import com.transitops.util.JsonUtil;
import lombok.Data;

import java.util.List;
import java.util.Map;

/** Shape the React frontend expects for a trip object (includes timeline array). */
@Data
public class TripDto {

    public String id;
    public String source;
    public String destination;
    public String vehicleId;
    public String vehicleName;
    public String driverId;
    public String driverName;
    public String cargoType;
    public Integer cargoWeight;
    public Integer distance;
    public Integer fuelUsed;
    public Double expectedRevenue;
    public Integer estimatedFuel;
    public Double operationalCost;
    public String notes;
    public String status;
    public List<Map<String, Object>> timeline;

    public static TripDto from(Trip t) {
        TripDto dto = new TripDto();
        dto.id              = t.getId();
        dto.source          = t.getSource();
        dto.destination     = t.getDestination();
        dto.vehicleId       = t.getVehicleId();
        dto.vehicleName     = t.getVehicleName();
        dto.driverId        = t.getDriverId();
        dto.driverName      = t.getDriverName();
        dto.cargoType       = t.getCargoType();
        dto.cargoWeight     = t.getCargoWeight();
        dto.distance        = t.getDistance();
        dto.fuelUsed        = t.getFuelUsed();
        dto.expectedRevenue = t.getExpectedRevenue();
        dto.estimatedFuel   = t.getEstimatedFuel();
        dto.operationalCost = t.getOperationalCost();
        dto.notes           = t.getNotes();
        dto.status          = t.getStatus();
        dto.timeline        = JsonUtil.toList(t.getTimelineJson());
        return dto;
    }
}
