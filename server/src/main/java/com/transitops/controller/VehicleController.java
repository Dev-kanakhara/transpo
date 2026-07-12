package com.transitops.controller;

import com.transitops.dto.VehicleDto;
import com.transitops.service.VehicleService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/vehicles")
@RequiredArgsConstructor
public class VehicleController {

    private final VehicleService vehicleService;

    @GetMapping
    public List<VehicleDto> getAllVehicles() {
        return vehicleService.findAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public VehicleDto createVehicle(@RequestBody Map<String, Object> body) {
        return vehicleService.create(body);
    }

    @PatchMapping("/{id}")
    public VehicleDto patchVehicle(@PathVariable String id, @RequestBody Map<String, Object> body) {
        return vehicleService.patch(id, body);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteVehicle(@PathVariable String id) {
        vehicleService.delete(id);
    }
}
