package com.transitops.controller;

import com.transitops.dto.MaintenanceDto;
import com.transitops.service.MaintenanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/maintenance")
@RequiredArgsConstructor
public class MaintenanceController {

    private final MaintenanceService maintenanceService;

    @GetMapping
    public List<MaintenanceDto> getAllMaintenances() {
        return maintenanceService.findAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MaintenanceDto createMaintenance(@RequestBody Map<String, Object> body) {
        return maintenanceService.create(body);
    }

    @PatchMapping("/{id}")
    public MaintenanceDto patchMaintenance(@PathVariable String id, @RequestBody Map<String, Object> body) {
        return maintenanceService.patch(id, body);
    }
}
