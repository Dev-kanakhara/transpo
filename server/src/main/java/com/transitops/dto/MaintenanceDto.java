package com.transitops.dto;

import com.transitops.entity.Maintenance;
import com.transitops.util.JsonUtil;
import lombok.Data;

import java.util.List;
import java.util.Map;

@Data
public class MaintenanceDto {

    public String id;
    public String vehicleId;
    public String vehicleName;
    public String issue;
    public String priority;
    public String mechanic;
    public Double estimatedCost;
    public Double spentCost;
    public String dueDate;
    public String status;
    public String notes;
    public List<Map<String, Object>> timeline;
    public List<Map<String, Object>> parts;

    public static MaintenanceDto from(Maintenance m) {
        MaintenanceDto dto = new MaintenanceDto();
        dto.id            = m.getId();
        dto.vehicleId     = m.getVehicleId();
        dto.vehicleName   = m.getVehicleName();
        dto.issue         = m.getIssue();
        dto.priority      = m.getPriority();
        dto.mechanic      = m.getMechanic();
        dto.estimatedCost = m.getEstimatedCost();
        dto.spentCost     = m.getSpentCost();
        dto.dueDate       = m.getDueDate();
        dto.status        = m.getStatus();
        dto.notes         = m.getNotes();
        dto.timeline      = JsonUtil.toList(m.getTimelineJson());
        dto.parts         = JsonUtil.toList(m.getPartsJson());
        return dto;
    }
}
