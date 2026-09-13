export type ShipmentStatus =
  | "in_transit"
  | "delayed"
  | "delivered"
  | "customs_hold"
  | "pending"
  | "cancelled";

export type CarrierStatus = "active" | "suspended" | "under_review";

export type Priority = "high" | "medium" | "low";

export interface Shipment {
  id: string;
  trackingNumber: string;
  carrierId: string;
  origin: string;
  destination: string;
  status: ShipmentStatus;
  estimatedDelivery: string;
  actualDelivery: string | null;
  weight: number;
  packages: number;
  value: number;
  priority: Priority;
  customerName: string;
  customerCompany: string;
  routeId: string;
  lastKnownLocation: string;
  createdAt: string;
  updatedAt: string;
}

export interface Carrier {
  id: string;
  name: string;
  code: string;
  status: CarrierStatus;
  onTimeRate: number;
  avgTransitDays: number;
  activeShipments: number;
  totalShipments: number;
  rating: number;
}

export interface TrackingEvent {
  id: string;
  shipmentId: string;
  timestamp: string;
  location: string;
  status: string;
  description: string;
  latitude: number;
  longitude: number;
}

export type PortDwellRiskLevel = "low" | "medium" | "high" | "critical";

export type DockAppointmentStatus = "ready" | "at_risk" | "blocked";

export type DockCheckInMode = "digital" | "manual";

export type DockGateValidationStatus = "validated" | "needs_review" | "missing";

export type DockPreArrivalPacketStatus =
  | "complete"
  | "missing_vehicle_id"
  | "cargo_mismatch";

export type DockAppointmentConstraint =
  | "yard_congestion"
  | "receiver_closed"
  | "unstaged_freight"
  | "slot_overrun"
  | "none";

export type DockDoorAssignmentStatus =
  | "confirmed"
  | "reassignment_required"
  | "unassigned";

export type DockFlowDirection = "inbound" | "outbound";

export type DockDoorFlowConflict =
  | "none"
  | "inbound_overrun"
  | "outbound_pickup_at_risk";

export type DockLaborReadiness = "crew_confirmed" | "crew_shortfall";

export type DockEquipmentReadiness = "ready" | "forklift_unavailable";

export type DockTrailerSpottingStatus =
  | "spotted_at_door"
  | "spotter_queued"
  | "trailer_location_unverified";

export type DockSealVerificationStatus =
  | "verified_intact"
  | "pending_verification"
  | "damaged_hold";

export type DockSafetyInterlockStatus =
  | "verified_ready"
  | "restraint_pending"
  | "leveler_fault_hold";

export type DockTrailerSupportStatus =
  | "tractor_coupled"
  | "fixed_jacks_verified"
  | "support_required_hold";

export type DockColdChainStatus =
  | "within_range_verified"
  | "pre_cool_pending"
  | "temperature_excursion_hold";

export type DockEmptyTrailerRemovalStatus =
  | "removed_door_released"
  | "hostler_queued"
  | "removal_unplanned";

export type DockDetentionResponsibility =
  | "carrier"
  | "facility"
  | "unattributed";

export type DockDetentionEvidenceStatus =
  | "evidence_complete"
  | "missing_timestamps"
  | "conflicting_timestamps";

export type DockCarrierArrivalStatus =
  | 'on_schedule'
  | 'late_risk'
  | 'no_show_review';

export type DockNoShowRecoveryStatus =
  | 'not_required'
  | 'monitor_check_in'
  | 'operator_confirmation_required';

export type DockAppointmentAdherence =
  | "within_window"
  | "late"
  | "no_show";

export type DockAppointmentConfirmationStatus =
  | 'confirmed'
  | 'carrier_follow_up_due'
  | 'operator_escalation_due';

export type DockDwellPhase =
  | "gate_to_dock"
  | "dock_to_service"
  | "service_duration"
  | "service_to_gate_out";

export interface DockDwellBreakdown {
  gateToDockMinutes: number;
  dockToServiceMinutes: number;
  serviceDurationMinutes: number;
  serviceToGateOutMinutes: number;
  dominantPhase: DockDwellPhase;
}

export interface PortDwellRisk {
  shipmentId: string;
  facility: string;
  dwellHours: number;
  freeTimeHoursRemaining: number;
  riskLevel: PortDwellRiskLevel;
  nextAction: string;
  detentionDailyRate: number;
  estimatedDemurrageCost: number;
}

export interface DockAppointmentRisk {
  shipmentId: string;
  facility: string;
  appointmentWindow: string;
  appointmentSlotMinutes: number;
  etaMinutesAway: number;
  dockTurnMinutes: number;
  dwellBreakdown: DockDwellBreakdown;
  freightStaged: boolean;
  checkInMode: DockCheckInMode;
  gateValidationStatus: DockGateValidationStatus;
  gateQueueWaitMinutes: number | null;
  preArrivalPacketStatus: DockPreArrivalPacketStatus;
  sealVerificationStatus: DockSealVerificationStatus;
  dockSafetyInterlockStatus: DockSafetyInterlockStatus;
  trailerSupportStatus: DockTrailerSupportStatus;
  coldChainStatus: DockColdChainStatus;
  emptyTrailerRemovalStatus: DockEmptyTrailerRemovalStatus;
  carrierArrivalStatus: DockCarrierArrivalStatus;
  noShowRecoveryStatus: DockNoShowRecoveryStatus;
  noShowGraceMinutes: number | null;
  appointmentAdherence: DockAppointmentAdherence;
  appointmentVarianceMinutes: number | null;
  appointmentConfirmationStatus: DockAppointmentConfirmationStatus;
  confirmationOwner: string;
  nextConfirmationDueMinutes: number | null;
  assignedDockDoor: string | null;
  dockDoorAssignmentStatus: DockDoorAssignmentStatus;
  dockFlowDirection: DockFlowDirection;
  dockDoorFlowConflict: DockDoorFlowConflict;
  laborReadiness: DockLaborReadiness;
  equipmentReadiness: DockEquipmentReadiness;
  trailerSpottingStatus: DockTrailerSpottingStatus;
  spotMoveEtaMinutes: number | null;
  spotMoveWaitMinutes: number | null;
  spotMoveSlaMinutes: number;
  receiverConstraint: DockAppointmentConstraint;
  rescheduleByMinutes: number | null;
  cutoffRiskMinutes: number | null;
  detentionFreeMinutes: number;
  detentionHourlyRate: number;
  estimatedDetentionCost: number;
  detentionResponsibility: DockDetentionResponsibility;
  detentionEvidenceStatus: DockDetentionEvidenceStatus;
  status: DockAppointmentStatus;
  mitigation: string;
}

export function isDockServiceReleased(risk: DockAppointmentRisk): boolean {
  return (
    risk.status === "ready" &&
    risk.coldChainStatus === "within_range_verified" &&
    (risk.trailerSupportStatus === "tractor_coupled" ||
      risk.trailerSupportStatus === "fixed_jacks_verified")
  );
}

export function isDetentionChargebackReady(risk: DockAppointmentRisk): boolean {
  return (
    risk.estimatedDetentionCost > 0 &&
    risk.detentionResponsibility === "carrier" &&
    risk.detentionEvidenceStatus === "evidence_complete"
  );
}

export interface RouteSegment {
  from: string;
  to: string;
  distanceKm: number;
  mode: "road" | "rail" | "air" | "sea";
  avgHours: number;
}

export interface Route {
  id: string;
  name: string;
  origin: string;
  destination: string;
  distance: number;
  avgTransitHours: number;
  segments: RouteSegment[];
  waypoints: string[];
  optimized: boolean;
}

export interface WarehouseMetrics {
  activeShipments: number;
  onTimeRate: number;
  avgTransitDays: number;
  activeAlerts: number;
  totalCarriers: number;
  totalInTransit: number;
  delayedCount: number;
  deliveredToday: number;
}
