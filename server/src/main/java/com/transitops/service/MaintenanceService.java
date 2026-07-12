package com.transitops.service;

import com.transitops.dto.MaintenanceDto;
import com.transitops.entity.Maintenance;
import com.transitops.repository.MaintenanceRepository;
import com.transitops.util.JsonUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class MaintenanceService {

    private final MaintenanceRepository repo;

    public List<MaintenanceDto> findAll() {
        return repo.findAll().stream().map(MaintenanceDto::from).toList();
    }

    public MaintenanceDto create(Map<String, Object> body) {
        Maintenance m = new Maintenance();
        m.setId("m-" + UUID.randomUUID().toString().substring(0, 8));
        applyFields(m, body);
        if (m.getTimelineJson() == null || m.getTimelineJson().isBlank()) {
            String status = m.getStatus() != null ? m.getStatus() : "Scheduled";
            List<Map<String, Object>> tl = new ArrayList<>();
            tl.add(Map.of("status", status, "date", today(), "comment", "Scheduled"));
            m.setTimelineJson(JsonUtil.toJson(tl));
        }
        return MaintenanceDto.from(repo.save(m));
    }

    public MaintenanceDto patch(String id, Map<String, Object> body) {
        Maintenance m = repo.findById(id).orElseThrow(() -> new RuntimeException("Maintenance not found: " + id));

        String prevStatus = m.getStatus();
        applyFields(m, body);

        // Append timeline entry when status changes
        if (body.containsKey("status") && !body.get("status").equals(prevStatus)) {
            List<Map<String, Object>> tl = new ArrayList<>(JsonUtil.toList(m.getTimelineJson()));
            tl.add(Map.of("status", m.getStatus(), "date", today(),
                    "comment", "Status moved to " + m.getStatus()));
            m.setTimelineJson(JsonUtil.toJson(tl));
        }
        return MaintenanceDto.from(repo.save(m));
    }

    private void applyFields(Maintenance m, Map<String, Object> body) {
        if (body.containsKey("vehicleId"))     m.setVehicleId((String) body.get("vehicleId"));
        if (body.containsKey("vehicleName"))   m.setVehicleName((String) body.get("vehicleName"));
        if (body.containsKey("issue"))         m.setIssue((String) body.get("issue"));
        if (body.containsKey("priority"))      m.setPriority((String) body.get("priority"));
        if (body.containsKey("mechanic"))      m.setMechanic((String) body.get("mechanic"));
        if (body.containsKey("estimatedCost")) m.setEstimatedCost(toDouble(body.get("estimatedCost")));
        if (body.containsKey("spentCost"))     m.setSpentCost(toDouble(body.get("spentCost")));
        if (body.containsKey("dueDate"))       m.setDueDate((String) body.get("dueDate"));
        if (body.containsKey("status"))        m.setStatus((String) body.get("status"));
        if (body.containsKey("notes"))         m.setNotes((String) body.get("notes"));
        if (body.containsKey("timeline"))      m.setTimelineJson(JsonUtil.toJson(body.get("timeline")));
        if (body.containsKey("parts"))         m.setPartsJson(JsonUtil.toJson(body.get("parts")));
    }

    private static String today() { return LocalDate.now().toString(); }

    private static Double toDouble(Object o) {
        if (o == null) return null;
        if (o instanceof Double d) return d;
        if (o instanceof Number n) return n.doubleValue();
        return Double.parseDouble(o.toString());
    }
}
