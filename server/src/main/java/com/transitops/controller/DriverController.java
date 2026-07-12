package com.transitops.controller;

import com.transitops.entity.Driver;
import com.transitops.service.DriverService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/drivers")
@RequiredArgsConstructor
public class DriverController {

    private final DriverService driverService;

    @GetMapping
    public List<Driver> getAllDrivers() {
        return driverService.findAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Driver createDriver(@RequestBody Map<String, Object> body) {
        return driverService.create(body);
    }

    @PatchMapping("/{id}")
    public Driver patchDriver(@PathVariable String id, @RequestBody Map<String, Object> body) {
        return driverService.patch(id, body);
    }
}
