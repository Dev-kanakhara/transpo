package com.transitops.service;

import com.transitops.entity.Expense;
import com.transitops.repository.ExpenseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ExpenseService {

    private final ExpenseRepository repo;

    public List<Expense> findAll() { return repo.findAll(); }

    public Expense create(Map<String, Object> body) {
        Expense e = new Expense();
        e.setId("e-" + UUID.randomUUID().toString().substring(0, 8));
        if (body.containsKey("type"))        e.setType((String) body.get("type"));
        if (body.containsKey("category"))    e.setCategory((String) body.get("category"));
        if (body.containsKey("amount"))      e.setAmount(toDouble(body.get("amount")));
        if (body.containsKey("vehicleId"))   e.setVehicleId((String) body.get("vehicleId"));
        if (body.containsKey("vehicleName")) e.setVehicleName((String) body.get("vehicleName"));
        if (body.containsKey("date"))        e.setDate((String) body.get("date"));
        if (body.containsKey("notes"))       e.setNotes((String) body.get("notes"));
        return repo.save(e);
    }

    private static Double toDouble(Object o) {
        if (o == null) return null;
        if (o instanceof Double d) return d;
        if (o instanceof Number n) return n.doubleValue();
        return Double.parseDouble(o.toString());
    }
}
