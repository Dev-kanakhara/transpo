package com.transitops.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.transitops.dto.TripDto;
import com.transitops.entity.Trip;
import com.transitops.repository.TripRepository;
import com.transitops.util.JsonUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TripService {

    private final TripRepository repo;
    private final ObjectMapper   mapper;

    public List<TripDto> findAll() {
        return repo.findAll().stream().map(TripDto::from).toList();
    }

    public TripDto create(Map<String, Object> body) {
        Trip t = new Trip();
        t.setId("t-" + (1000 + (int)(Math.random() * 9000)));
        applyFields(t, body);

        // Ensure timeline exists
        if (t.getTimelineJson() == null || t.getTimelineJson().isBlank()) {
            String status = t.getStatus() != null ? t.getStatus() : "Draft";
            List<Map<String, Object>> tl = new ArrayList<>();
            tl.add(Map.of(
                "status",  status,
                "time",    now(),
                "comment", "Trip created"
            ));
            t.setTimelineJson(JsonUtil.toJson(tl));
        }
        return TripDto.from(repo.save(t));
    }

    public TripDto updateStatus(String id, Map<String, Object> body) {
        Trip t = repo.findById(id).orElseThrow(() -> new RuntimeException("Trip not found: " + id));

        String nextStatus = (String) body.get("status");
        String comment    = body.getOrDefault("comment", "Status updated").toString();

        t.setStatus(nextStatus);

        // Append to timeline
        List<Map<String, Object>> tl = new ArrayList<>(JsonUtil.toList(t.getTimelineJson()));
        tl.add(Map.of("status", nextStatus, "time", now(), "comment", comment));
        t.setTimelineJson(JsonUtil.toJson(tl));

        if ("Completed".equals(nextStatus) && t.getEstimatedFuel() != null) {
            t.setFuelUsed(t.getEstimatedFuel());
        }

        return TripDto.from(repo.save(t));
    }

    private void applyFields(Trip t, Map<String, Object> body) {
        if (body.containsKey("source"))          t.setSource((String) body.get("source"));
        if (body.containsKey("destination"))     t.setDestination((String) body.get("destination"));
        if (body.containsKey("vehicleId"))       t.setVehicleId((String) body.get("vehicleId"));
        if (body.containsKey("vehicleName"))     t.setVehicleName((String) body.get("vehicleName"));
        if (body.containsKey("driverId"))        t.setDriverId((String) body.get("driverId"));
        if (body.containsKey("driverName"))      t.setDriverName((String) body.get("driverName"));
        if (body.containsKey("cargoType"))       t.setCargoType((String) body.get("cargoType"));
        if (body.containsKey("cargoWeight"))     t.setCargoWeight(toInt(body.get("cargoWeight")));
        if (body.containsKey("distance"))        t.setDistance(toInt(body.get("distance")));
        if (body.containsKey("fuelUsed"))        t.setFuelUsed(toInt(body.get("fuelUsed")));
        if (body.containsKey("expectedRevenue")) t.setExpectedRevenue(toDouble(body.get("expectedRevenue")));
        if (body.containsKey("estimatedFuel"))   t.setEstimatedFuel(toInt(body.get("estimatedFuel")));
        if (body.containsKey("operationalCost")) t.setOperationalCost(toDouble(body.get("operationalCost")));
        if (body.containsKey("notes"))           t.setNotes((String) body.get("notes"));
        if (body.containsKey("status"))          t.setStatus((String) body.get("status"));
        if (body.containsKey("timeline"))        t.setTimelineJson(JsonUtil.toJson(body.get("timeline")));
    }

    private static String now() {
        return LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd hh:mm a"));
    }

    private static Integer toInt(Object o) {
        if (o == null) return null;
        if (o instanceof Integer i) return i;
        if (o instanceof Number n)  return n.intValue();
        return Integer.parseInt(o.toString());
    }

    private static Double toDouble(Object o) {
        if (o == null) return null;
        if (o instanceof Double d) return d;
        if (o instanceof Number n) return n.doubleValue();
        return Double.parseDouble(o.toString());
    }
}
