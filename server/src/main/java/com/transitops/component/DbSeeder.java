package com.transitops.component;

import com.transitops.entity.*;
import com.transitops.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DbSeeder implements CommandLineRunner {

    private final VehicleRepository vehicleRepo;
    private final DriverRepository driverRepo;
    private final TripRepository tripRepo;
    private final MaintenanceRepository maintenanceRepo;
    private final ExpenseRepository expenseRepo;
    private final FuelLogRepository fuelLogRepo;
    private final NotificationRepository notificationRepo;

    @Override
    public void run(String... args) throws Exception {
        if (vehicleRepo.count() > 0) {
            log.info("Database already seeded with vehicles. Skipping seeding.");
            return;
        }

        log.info("Seeding database with TransitOps mock data...");

        // 1. Seed Vehicles
        Vehicle v1 = Vehicle.builder()
                .id("v1")
                .name("Volvo FH16 Heavy Hauler")
                .regNumber("CA-9823-TX")
                .model("FH16 Globetrotter")
                .type("Heavy Truck")
                .capacity(25000)
                .acqCost(145000.0)
                .purchaseDate("2024-03-15")
                .fuelType("Diesel")
                .odometer(48200)
                .fuelLevel(82)
                .mileage(3.2)
                .status("Available")
                .image("https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600")
                .region("Northeast")
                .currentDriver(null)
                .docInsurance("INS-992381-A")
                .docInsuranceExpiry("2027-03-14")
                .docFitnessCert("FIT-2283-B")
                .docFitnessExpiry("2026-09-15")
                .build();

        Vehicle v2 = Vehicle.builder()
                .id("v2")
                .name("Scania R500 Cargo Cruiser")
                .regNumber("TX-4402-FL")
                .model("R500 V8")
                .type("Heavy Truck")
                .capacity(22000)
                .acqCost(138000.0)
                .purchaseDate("2023-11-20")
                .fuelType("Diesel")
                .odometer(112450)
                .fuelLevel(45)
                .mileage(3.4)
                .status("On Trip")
                .image("https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600")
                .region("Southwest")
                .currentDriver("Robert Chen")
                .docInsurance("INS-440289-F")
                .docInsuranceExpiry("2026-11-19")
                .docFitnessCert("FIT-4492-C")
                .docFitnessExpiry("2026-11-20")
                .build();

        Vehicle v3 = Vehicle.builder()
                .id("v3")
                .name("Isuzu NPR Delivery Van")
                .regNumber("NY-8831-NY")
                .model("NPR HD")
                .type("Medium Box Truck")
                .capacity(8000)
                .acqCost(52000.0)
                .purchaseDate("2024-01-10")
                .fuelType("Diesel")
                .odometer(22800)
                .fuelLevel(15)
                .mileage(5.5)
                .status("Maintenance")
                .image("https://images.unsplash.com/photo-1595246140625-573b715d11dc?w=600")
                .region("Northeast")
                .currentDriver(null)
                .docInsurance("INS-883190-N")
                .docInsuranceExpiry("2026-01-09")
                .docFitnessCert("FIT-8831-D")
                .docFitnessExpiry("2026-07-28")
                .build();

        Vehicle v4 = Vehicle.builder()
                .id("v4")
                .name("Ford Transit Connect E-Van")
                .regNumber("CA-1029-SF")
                .model("Transit E-Connect")
                .type("Electric Van")
                .capacity(1500)
                .acqCost(45000.0)
                .purchaseDate("2024-05-01")
                .fuelType("Electric")
                .odometer(8400)
                .fuelLevel(98)
                .mileage(6.8)
                .status("Available")
                .image("https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600")
                .region("West Coast")
                .currentDriver(null)
                .docInsurance("INS-102933-E")
                .docInsuranceExpiry("2027-04-30")
                .docFitnessCert("FIT-1029-E")
                .docFitnessExpiry("2027-05-01")
                .build();

        Vehicle v5 = Vehicle.builder()
                .id("v5")
                .name("Mercedes-Benz Actros 2645")
                .regNumber("GA-9912-ATL")
                .model("Actros 2645")
                .type("Heavy Truck")
                .capacity(26000)
                .acqCost(152000.0)
                .purchaseDate("2022-09-18")
                .fuelType("Diesel")
                .odometer(285400)
                .fuelLevel(60)
                .mileage(3.1)
                .status("Retired")
                .image("https://images.unsplash.com/photo-1516576885665-3cc6822c9e78?w=600")
                .region("Southeast")
                .currentDriver(null)
                .docInsurance("INS-991209-R")
                .docInsuranceExpiry("2025-09-17")
                .docFitnessCert("FIT-9912-R")
                .docFitnessExpiry("2025-09-18")
                .build();

        Vehicle v6 = Vehicle.builder()
                .id("v6")
                .name("Freightliner Cascadia 126")
                .regNumber("WA-7729-SEA")
                .model("Cascadia Aero")
                .type("Heavy Truck")
                .capacity(24000)
                .acqCost(142000.0)
                .purchaseDate("2023-04-05")
                .fuelType("Diesel")
                .odometer(94500)
                .fuelLevel(75)
                .mileage(3.3)
                .status("Available")
                .image("https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600")
                .region("Northwest")
                .currentDriver(null)
                .docInsurance("INS-772944-W")
                .docInsuranceExpiry("2026-04-04")
                .docFitnessCert("FIT-7729-A")
                .docFitnessExpiry("2026-04-05")
                .build();

        vehicleRepo.saveAll(List.of(v1, v2, v3, v4, v5, v6));

        // 2. Seed Drivers
        Driver d1 = Driver.builder()
                .id("d1")
                .name("Robert Chen")
                .photo("https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=150")
                .licenseNumber("DL-CA993081")
                .licenseCategory("Class A CDL")
                .expiryDate("2027-08-12")
                .safetyScore(94)
                .tripsCompleted(142)
                .contact("+1 (555) 302-9988")
                .status("On Trip")
                .email("robert.chen@transitops.com")
                .build();

        Driver d2 = Driver.builder()
                .id("d2")
                .name("Marcus Vance")
                .photo("https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150")
                .licenseNumber("DL-TX884910")
                .licenseCategory("Class A CDL")
                .expiryDate("2026-10-30")
                .safetyScore(98)
                .tripsCompleted(89)
                .contact("+1 (555) 773-4019")
                .status("Available")
                .email("marcus.v@transitops.com")
                .build();

        Driver d3 = Driver.builder()
                .id("d3")
                .name("Billy Graham")
                .photo("https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150")
                .licenseNumber("DL-NY773910")
                .licenseCategory("Class B CDL")
                .expiryDate("2023-05-14")
                .safetyScore(82)
                .tripsCompleted(215)
                .contact("+1 (555) 881-2290")
                .status("Expired License")
                .email("billy.g@transitops.com")
                .build();

        Driver d4 = Driver.builder()
                .id("d4")
                .name("Carlos Mendez")
                .photo("https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150")
                .licenseNumber("DL-FL339487")
                .licenseCategory("Class A CDL")
                .expiryDate("2028-01-20")
                .safetyScore(71)
                .tripsCompleted(54)
                .contact("+1 (555) 449-0192")
                .status("Suspended")
                .email("carlos.m@transitops.com")
                .build();

        Driver d5 = Driver.builder()
                .id("d5")
                .name("Amara Okafor")
                .photo("https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150")
                .licenseNumber("DL-GA112964")
                .licenseCategory("Class A CDL")
                .expiryDate("2027-11-04")
                .safetyScore(96)
                .tripsCompleted(110)
                .contact("+1 (555) 993-2283")
                .status("Available")
                .email("amara.o@transitops.com")
                .build();

        Driver d6 = Driver.builder()
                .id("d6")
                .name("Devin Larson")
                .photo("https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150")
                .licenseNumber("DL-WA998312")
                .licenseCategory("Class B CDL")
                .expiryDate("2026-12-15")
                .safetyScore(88)
                .tripsCompleted(67)
                .contact("+1 (555) 601-3091")
                .status("Off Duty")
                .email("devin.l@transitops.com")
                .build();

        driverRepo.saveAll(List.of(d1, d2, d3, d4, d5, d6));

        // 3. Seed Trips
        Trip t1 = Trip.builder()
                .id("t-1001")
                .source("Logistics Hub A, Dallas TX")
                .destination("Distribution Center C, Austin TX")
                .vehicleId("v2")
                .vehicleName("Scania R500 Cargo Cruiser (TX-4402-FL)")
                .driverId("d1")
                .driverName("Robert Chen")
                .cargoType("Retail Goods / Pallets")
                .cargoWeight(18500)
                .distance(310)
                .fuelUsed(91)
                .expectedRevenue(2400.0)
                .estimatedFuel(95)
                .operationalCost(820.0)
                .notes("Fragile retail inventory. Drive carefully through Expressway 35.")
                .status("On Route")
                .timelineJson("[\n" +
                        "  {\"status\": \"Draft\", \"time\": \"2026-07-11 08:30 AM\", \"comment\": \"Trip draft created by dispatcher\"},\n" +
                        "  {\"status\": \"Assigned\", \"time\": \"2026-07-11 10:00 AM\", \"comment\": \"Vehicle TX-4402-FL and Driver Robert Chen assigned\"},\n" +
                        "  {\"status\": \"Dispatched\", \"time\": \"2026-07-12 06:00 AM\", \"comment\": \"Security check cleared and gated out\"},\n" +
                        "  {\"status\": \"On Route\", \"time\": \"2026-07-12 08:15 AM\", \"comment\": \"Passed Waco Toll checkpoint, normal speed\"}\n" +
                        "]")
                .build();

        Trip t2 = Trip.builder()
                .id("t-1002")
                .source("Seaport Container Yard, Houston TX")
                .destination("Regional Warehouse 4, Fort Worth TX")
                .vehicleId("v1")
                .vehicleName("Volvo FH16 Heavy Hauler (CA-9823-TX)")
                .driverId("d2")
                .driverName("Marcus Vance")
                .cargoType("Industrial Metal Pipes")
                .cargoWeight(24000)
                .distance(430)
                .fuelUsed(135)
                .expectedRevenue(3800.0)
                .estimatedFuel(134)
                .operationalCost(1100.0)
                .notes("Permit secured for heavy freight. Standard safety speed required.")
                .status("Completed")
                .timelineJson("[\n" +
                        "  {\"status\": \"Draft\", \"time\": \"2026-07-09 11:00 AM\", \"comment\": \"Heavy cargo shipment scheduled\"},\n" +
                        "  {\"status\": \"Assigned\", \"time\": \"2026-07-09 02:00 PM\", \"comment\": \"Volvo FH16 assigned\"},\n" +
                        "  {\"status\": \"Dispatched\", \"time\": \"2026-07-10 05:30 AM\", \"comment\": \"Departed Houston Seaport Yard\"},\n" +
                        "  {\"status\": \"On Route\", \"time\": \"2026-07-10 09:30 AM\", \"comment\": \"Fuel top-up at Huntsville. Normal operation\"},\n" +
                        "  {\"status\": \"Completed\", \"time\": \"2026-07-10 03:45 PM\", \"comment\": \"Cargo offloaded at Fort Worth. Unloading verified\"}\n" +
                        "]")
                .build();

        Trip t3 = Trip.builder()
                .id("t-1003")
                .source("Pharma Depo, Jersey City NJ")
                .destination("Metro Hospital Central, Boston MA")
                .vehicleId("v3")
                .vehicleName("Isuzu NPR Delivery Van (NY-8831-NY)")
                .driverId("d6")
                .driverName("Devin Larson")
                .cargoType("Temperature-Controlled Medicine")
                .cargoWeight(4500)
                .distance(360)
                .fuelUsed(65)
                .expectedRevenue(1900.0)
                .estimatedFuel(65)
                .operationalCost(550.0)
                .notes("Reefer thermostat must be calibrated at 4°C throughout the trip.")
                .status("Draft")
                .timelineJson("[\n" +
                        "  {\"status\": \"Draft\", \"time\": \"2026-07-12 08:30 AM\", \"comment\": \"Urgent medical inventory dispatch loaded\"}\n" +
                        "]")
                .build();

        tripRepo.saveAll(List.of(t1, t2, t3));

        // 4. Seed Maintenance Logs
        Maintenance m1 = Maintenance.builder()
                .id("m1")
                .vehicleId("v3")
                .vehicleName("Isuzu NPR Delivery Van (NY-8831-NY)")
                .issue("Brake Pad Replacement & Rotor Grinding Noise")
                .priority("High")
                .mechanic("Swift Garage & Co.")
                .estimatedCost(850.0)
                .spentCost(0.0)
                .dueDate("2026-07-14")
                .status("In Progress")
                .notes("Brake squeaking reported by driver. Inspect front and rear callipers.")
                .timelineJson("[\n" +
                        "  {\"status\": \"Scheduled\", \"date\": \"2026-07-11\", \"comment\": \"Scheduled on driver warning report\"},\n" +
                        "  {\"status\": \"In Progress\", \"date\": \"2026-07-12\", \"comment\": \"Vehicle arrived at shop. Disassembly started\"}\n" +
                        "]")
                .partsJson("[\n" +
                        "  {\"name\": \"Front Ceramic Brake Pads\", \"qty\": 2, \"cost\": 180},\n" +
                        "  {\"name\": \"Brake Rotors\", \"qty\": 2, \"cost\": 220},\n" +
                        "  {\"name\": \"Dot 4 Brake Fluid\", \"qty\": 1, \"cost\": 25},\n" +
                        "  {\"name\": \"Labor Fee\", \"qty\": 1, \"cost\": 425}\n" +
                        "]")
                .build();

        Maintenance m2 = Maintenance.builder()
                .id("m2")
                .vehicleId("v6")
                .vehicleName("Freightliner Cascadia 126 (WA-7729-SEA)")
                .issue("100k Mile Engine Lubrication Service & Oil Change")
                .priority("Medium")
                .mechanic("Apex Fleet Care")
                .estimatedCost(650.0)
                .spentCost(650.0)
                .dueDate("2026-07-10")
                .status("Completed")
                .notes("Standard mileage oil checkup. All filters replaced (fuel, air, cabin).")
                .timelineJson("[\n" +
                        "  {\"status\": \"Scheduled\", \"date\": \"2026-07-08\", \"comment\": \"Routine scheduling alarm triggered\"},\n" +
                        "  {\"status\": \"In Progress\", \"date\": \"2026-07-10 08:00 AM\", \"comment\": \"Initiated drain\"},\n" +
                        "  {\"status\": \"Completed\", \"date\": \"2026-07-10 12:30 PM\", \"comment\": \"Service completed, checklist marked ok\"}\n" +
                        "]")
                .partsJson("[\n" +
                        "  {\"name\": \"Heavy Duty 15W-40 Synthetic Oil\", \"qty\": 1, \"cost\": 280},\n" +
                        "  {\"name\": \"Fuel and Oil Filter kit\", \"qty\": 1, \"cost\": 120},\n" +
                        "  {\"name\": \"Labor Fee\", \"qty\": 1, \"cost\": 250}\n" +
                        "]")
                .build();

        Maintenance m3 = Maintenance.builder()
                .id("m3")
                .vehicleId("v1")
                .vehicleName("Volvo FH16 Heavy Hauler (CA-9823-TX)")
                .issue("Right Rear Tyre Pressure Sensor & Tread Inspection")
                .priority("Low")
                .mechanic("West-End Truck Wheels")
                .estimatedCost(320.0)
                .spentCost(0.0)
                .dueDate("2026-07-18")
                .status("Scheduled")
                .notes("Intermittent TPMS warning on panel. Tread depth is 5mm, need decision on retread.")
                .timelineJson("[\n" +
                        "  {\"status\": \"Scheduled\", \"date\": \"2026-07-12\", \"comment\": \"Sensor alarm reported\"}\n" +
                        "]")
                .partsJson("[\n" +
                        "  {\"name\": \"TPMS Valve Stem Sensor v2\", \"qty\": 1, \"cost\": 110},\n" +
                        "  {\"name\": \"Labor & Alignment\", \"qty\": 1, \"cost\": 210}\n" +
                        "]")
                .build();

        maintenanceRepo.saveAll(List.of(m1, m2, m3));

        // 5. Seed Fuel Logs
        FuelLog f1 = FuelLog.builder().id("f-1").vehicleId("v2").regNumber("TX-4402-FL").date("2026-07-11").liters(120.0).price(1.45).mileage(3.4).build();
        FuelLog f2 = FuelLog.builder().id("f-2").vehicleId("v1").regNumber("CA-9823-TX").date("2026-07-10").liters(240.0).price(1.52).mileage(3.2).build();
        FuelLog f3 = FuelLog.builder().id("f-3").vehicleId("v3").regNumber("NY-8831-NY").date("2026-07-09").liters(50.0).price(1.48).mileage(5.4).build();
        FuelLog f4 = FuelLog.builder().id("f-4").vehicleId("v2").regNumber("TX-4402-FL").date("2026-07-07").liters(110.0).price(1.42).mileage(3.3).build();
        FuelLog f5 = FuelLog.builder().id("f-5").vehicleId("v6").regNumber("WA-7729-SEA").date("2026-07-06").liters(180.0).price(1.39).mileage(3.5).build();

        fuelLogRepo.saveAll(List.of(f1, f2, f3, f4, f5));

        // 6. Seed Expenses
        Expense e1 = Expense.builder().id("e-1").type("Maintenance").category("Repairs").amount(650.0).vehicleId("v6").vehicleName("Freightliner Cascadia 126 (WA-7729-SEA)").date("2026-07-10").notes("Engine service").build();
        Expense e2 = Expense.builder().id("e-2").type("Toll").category("Trips").amount(154.0).vehicleId("v2").vehicleName("Scania R500 Cargo Cruiser (TX-4402-FL)").date("2026-07-11").notes("Dallas-Austin Expressway tollway").build();
        Expense e3 = Expense.builder().id("e-3").type("Insurance").category("Fixed").amount(2400.0).vehicleId("v1").vehicleName("Volvo FH16 Heavy Hauler (CA-9823-TX)").date("2026-07-01").notes("Semi-annual liability premium renewal").build();
        Expense e4 = Expense.builder().id("e-4").type("Tyres").category("Repairs").amount(1200.0).vehicleId("v3").vehicleName("Isuzu NPR Delivery Van (NY-8831-NY)").date("2026-06-25").notes("Rear steering pair replaced").build();
        Expense e5 = Expense.builder().id("e-5").type("Cleaning").category("Operational").amount(80.0).vehicleId("v4").vehicleName("Ford Transit Connect E-Van (CA-1029-SF)").date("2026-07-08").notes("High-pressure wash & sanitation").build();

        expenseRepo.saveAll(List.of(e1, e2, e3, e4, e5));

        // 7. Seed Notifications
        Notification n1 = Notification.builder().id("n1").type("License Expiring").text("Driver Billy Graham has an expired commercial driver license (EXPIRED: 2023-05-14).").isRead(false).time("2 mins ago").severity("danger").build();
        Notification n2 = Notification.builder().id("n2").type("Vehicle Due Maintenance").text("Volvo FH16 (CA-9823-TX) is exceeding maintenance interval mileage by 1,200 km.").isRead(false).time("1 hour ago").severity("warning").build();
        Notification n3 = Notification.builder().id("n3").type("Trip Completed").text("Trip t-1002 from Houston Seaport to Fort Worth has been marked COMPLETED.").isRead(true).time("3 hours ago").severity("success").build();
        Notification n4 = Notification.builder().id("n4").type("High Fuel Consumption").text("Isuzu NPR (NY-8831-NY) fuel efficiency dropped to 4.1 km/L on recent logs (Avg is 5.5).").isRead(false).time("5 hours ago").severity("warning").build();
        Notification n5 = Notification.builder().id("n5").type("Driver Suspended").text("Carlos Mendez status updated to SUSPENDED. Action needed to clear dispatch queues.").isRead(true).time("2 days ago").severity("danger").build();

        notificationRepo.saveAll(List.of(n1, n2, n3, n4, n5));

        log.info("Database seeding successfully completed.");
    }
}
