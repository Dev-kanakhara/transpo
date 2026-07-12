package com.transitops.service;

import com.transitops.dto.VehicleDto;
import com.transitops.entity.Vehicle;
import com.transitops.repository.VehicleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class VehicleService {

    private final VehicleRepository repo;

    public List<VehicleDto> findAll() {
        return repo.findAll().stream().map(VehicleDto::from).toList();
    }

    public VehicleDto create(Map<String, Object> body) {
        Vehicle v = new Vehicle();
        v.setId("v-" + UUID.randomUUID().toString().substring(0, 8));
        applyFields(v, body);
        return VehicleDto.from(repo.save(v));
    }

    public VehicleDto patch(String id, Map<String, Object> body) {
        Vehicle v = repo.findById(id).orElseThrow(() -> new RuntimeException("Vehicle not found: " + id));
        applyFields(v, body);
        return VehicleDto.from(repo.save(v));
    }

    public void delete(String id) {
        repo.deleteById(id);
    }

    private void applyFields(Vehicle v, Map<String, Object> body) {
        if (body.containsKey("name"))          v.setName((String) body.get("name"));
        if (body.containsKey("regNumber"))     v.setRegNumber((String) body.get("regNumber"));
        if (body.containsKey("model"))         v.setModel((String) body.get("model"));
        if (body.containsKey("type"))          v.setType((String) body.get("type"));
        if (body.containsKey("capacity"))      v.setCapacity(toInt(body.get("capacity")));
        if (body.containsKey("acqCost"))       v.setAcqCost(toDouble(body.get("acqCost")));
        if (body.containsKey("purchaseDate"))  v.setPurchaseDate((String) body.get("purchaseDate"));
        if (body.containsKey("fuelType"))      v.setFuelType((String) body.get("fuelType"));
        if (body.containsKey("odometer"))      v.setOdometer(toInt(body.get("odometer")));
        if (body.containsKey("fuelLevel"))     v.setFuelLevel(toInt(body.get("fuelLevel")));
        if (body.containsKey("mileage"))       v.setMileage(toDouble(body.get("mileage")));
        if (body.containsKey("status"))        v.setStatus((String) body.get("status"));
        if (body.containsKey("image"))         v.setImage((String) body.get("image"));
        if (body.containsKey("region"))        v.setRegion((String) body.get("region"));
        if (body.containsKey("currentDriver")) v.setCurrentDriver((String) body.get("currentDriver"));

        // Nested documents object
        if (body.containsKey("documents")) {
            @SuppressWarnings("unchecked")
            Map<String, String> docs = (Map<String, String>) body.get("documents");
            if (docs.containsKey("insurance"))       v.setDocInsurance(docs.get("insurance"));
            if (docs.containsKey("insuranceExpiry")) v.setDocInsuranceExpiry(docs.get("insuranceExpiry"));
            if (docs.containsKey("fitnessCert"))     v.setDocFitnessCert(docs.get("fitnessCert"));
            if (docs.containsKey("fitnessExpiry"))   v.setDocFitnessExpiry(docs.get("fitnessExpiry"));
        }
        // Flat doc fields (from add-vehicle form)
        if (body.containsKey("docInsurance"))       v.setDocInsurance((String) body.get("docInsurance"));
        if (body.containsKey("docInsuranceExpiry")) v.setDocInsuranceExpiry((String) body.get("docInsuranceExpiry"));
        if (body.containsKey("docFitnessCert"))     v.setDocFitnessCert((String) body.get("docFitnessCert"));
        if (body.containsKey("docFitnessExpiry"))   v.setDocFitnessExpiry((String) body.get("docFitnessExpiry"));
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
