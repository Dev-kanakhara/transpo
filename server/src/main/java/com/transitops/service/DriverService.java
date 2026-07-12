package com.transitops.service;

import com.transitops.entity.Driver;
import com.transitops.repository.DriverRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DriverService {

    private final DriverRepository repo;

    public List<Driver> findAll() {
        return repo.findAll();
    }

    public Driver create(Map<String, Object> body) {
        Driver d = new Driver();
        d.setId("d-" + UUID.randomUUID().toString().substring(0, 8));
        d.setTripsCompleted(0);
        d.setStatus("Available");
        applyFields(d, body);
        return repo.save(d);
    }

    public Driver patch(String id, Map<String, Object> body) {
        Driver d = repo.findById(id).orElseThrow(() -> new RuntimeException("Driver not found: " + id));
        applyFields(d, body);
        return repo.save(d);
    }

    private void applyFields(Driver d, Map<String, Object> body) {
        if (body.containsKey("name"))            d.setName((String) body.get("name"));
        if (body.containsKey("photo"))           d.setPhoto((String) body.get("photo"));
        if (body.containsKey("licenseNumber"))   d.setLicenseNumber((String) body.get("licenseNumber"));
        if (body.containsKey("licenseCategory")) d.setLicenseCategory((String) body.get("licenseCategory"));
        if (body.containsKey("expiryDate"))      d.setExpiryDate((String) body.get("expiryDate"));
        if (body.containsKey("safetyScore"))     d.setSafetyScore(toInt(body.get("safetyScore")));
        if (body.containsKey("tripsCompleted"))  d.setTripsCompleted(toInt(body.get("tripsCompleted")));
        if (body.containsKey("contact"))         d.setContact((String) body.get("contact"));
        if (body.containsKey("status"))          d.setStatus((String) body.get("status"));
        if (body.containsKey("email"))           d.setEmail((String) body.get("email"));
    }

    private static Integer toInt(Object o) {
        if (o == null) return null;
        if (o instanceof Integer i) return i;
        if (o instanceof Number n)  return n.intValue();
        return Integer.parseInt(o.toString());
    }
}
