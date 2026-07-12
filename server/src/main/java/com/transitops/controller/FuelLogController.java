package com.transitops.controller;

import com.transitops.entity.FuelLog;
import com.transitops.service.FuelLogService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/fuel-logs")
@RequiredArgsConstructor
public class FuelLogController {

    private final FuelLogService fuelLogService;

    @GetMapping
    public List<FuelLog> getAllFuelLogs() {
        return fuelLogService.findAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public FuelLog createFuelLog(@RequestBody Map<String, Object> body) {
        return fuelLogService.create(body);
    }
}
