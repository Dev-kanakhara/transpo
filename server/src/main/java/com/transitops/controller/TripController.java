package com.transitops.controller;

import com.transitops.dto.TripDto;
import com.transitops.service.TripService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/trips")
@RequiredArgsConstructor
public class TripController {

    private final TripService tripService;

    @GetMapping
    public List<TripDto> getAllTrips() {
        return tripService.findAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TripDto createTrip(@RequestBody Map<String, Object> body) {
        return tripService.create(body);
    }

    @PatchMapping("/{id}/status")
    public TripDto updateTripStatus(@PathVariable String id, @RequestBody Map<String, Object> body) {
        return tripService.updateStatus(id, body);
    }
}
