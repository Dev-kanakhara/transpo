package com.transitops.dto;

import com.transitops.entity.Vehicle;
import lombok.Data;

import java.util.Map;

/** Shape that the React frontend expects for a vehicle object. */
@Data
public class VehicleDto {

    public String id;
    public String name;
    public String regNumber;
    public String model;
    public String type;
    public Integer capacity;
    public Double acqCost;
    public String purchaseDate;
    public String fuelType;
    public Integer odometer;
    public Integer fuelLevel;
    public Double mileage;
    public String status;
    public String image;
    public String region;
    public String currentDriver;
    public Map<String, String> documents;

    public static VehicleDto from(Vehicle v) {
        VehicleDto dto = new VehicleDto();
        dto.id             = v.getId();
        dto.name           = v.getName();
        dto.regNumber      = v.getRegNumber();
        dto.model          = v.getModel();
        dto.type           = v.getType();
        dto.capacity       = v.getCapacity();
        dto.acqCost        = v.getAcqCost();
        dto.purchaseDate   = v.getPurchaseDate();
        dto.fuelType       = v.getFuelType();
        dto.odometer       = v.getOdometer();
        dto.fuelLevel      = v.getFuelLevel();
        dto.mileage        = v.getMileage();
        dto.status         = v.getStatus();
        dto.image          = v.getImage();
        dto.region         = v.getRegion();
        dto.currentDriver  = v.getCurrentDriver();
        dto.documents = Map.of(
            "insurance",       nullSafe(v.getDocInsurance()),
            "insuranceExpiry", nullSafe(v.getDocInsuranceExpiry()),
            "fitnessCert",     nullSafe(v.getDocFitnessCert()),
            "fitnessExpiry",   nullSafe(v.getDocFitnessExpiry())
        );
        return dto;
    }

    private static String nullSafe(String s) { return s != null ? s : ""; }
}
