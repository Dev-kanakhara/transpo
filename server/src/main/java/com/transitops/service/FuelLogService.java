package com.transitops.service;

import com.transitops.entity.FuelLog;
import com.transitops.repository.FuelLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class FuelLogService {

    private final FuelLogRepository repo;

    public List<FuelLog> findAll() { return repo.findAll(); }

    public FuelLog create(Map<String, Object> body) {
        FuelLog f = new FuelLog();
        f.setId("f-" + UUID.randomUUID().toString().substring(0, 8));
        if (body.containsKey("vehicleId"))  f.setVehicleId((String) body.get("vehicleId"));
        if (body.containsKey("regNumber"))  f.setRegNumber((String) body.get("regNumber"));
        if (body.containsKey("date"))       f.setDate((String) body.get("date"));
        if (body.containsKey("liters"))     f.setLiters(toDouble(body.get("liters")));
        if (body.containsKey("price"))      f.setPrice(toDouble(body.get("price")));
        if (body.containsKey("mileage"))    f.setMileage(toDouble(body.get("mileage")));
        return repo.save(f);
    }

    private static Double toDouble(Object o) {
        if (o == null) return null;
        if (o instanceof Double d) return d;
        if (o instanceof Number n) return n.doubleValue();
        return Double.parseDouble(o.toString());
    }
}
