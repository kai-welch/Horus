import { useRef } from "react";
import CoordinateManager from "../coordinateManager/CoordinateManager";
import { useCenterCoordinate } from "@/context/centerCoordinateContext";
import { useDisplayRange } from "@/context/displayRangeContext";

export class Aircraft {
  callsign: string;
  position: { x: number; y: number; altitude: number };
  vector: { heading: number; groundSpeed: number; verticalSpeed: number };
  instructedVector: { heading: number; groundSpeed: number; altitude: number };
  type: string; // 航空機カテゴリ（Commercial, Military, Helicopter）
  model: string; // 航空機機種（B738, F-35A, UH-60J等）
  originIata: string;
  originIcao: string;
  destinationIata: string;
  destinationIcao: string;
  eta: string; // You may want to change this to a Date object if needed
  label: { x: number; y: number };
  riskLevel: number; // 危険度（0-100）
  //currentCoordinate: { latitude: number; longitude: number };
  positionHistory: { lat: number; lon: number; altitude: number }[]; // 軌跡

  constructor(
    callsign: string,
    position: { x: number; y: number; altitude: number },
    vector: { heading: number; groundSpeed: number; verticalSpeed: number },
    instructedVector: {
      heading: number;
      groundSpeed: number;
      altitude: number;
    },
    type: string,
    model: string,
    originIata: string,
    originIcao: string,
    destinationIata: string,
    destinationIcao: string,
    eta: string,
    labelX: number = 50,
    labelY: number = 50,
    riskLevel: number = 0
  ) {
    this.callsign = callsign;
    this.position = position;
    this.vector = vector;
    this.instructedVector = instructedVector;
    this.type = type;
    this.model = model;
    this.originIata = originIata;
    this.originIcao = originIcao;
    this.destinationIata = destinationIata;
    this.destinationIcao = destinationIcao;
    this.eta = eta;
    this.label = { x: labelX, y: labelY }; // Default label position at (50, 50)
    this.riskLevel = riskLevel;
    /*
    this.currentCoordinate = CoordinateManager.calculateGeoCoordinates(
      position.x,
      position.y,
      useRef(useCenterCoordinate()).current,
      useRef(useDisplayRange()).current
    );
*/
    /*
    this.positionHistory = [
      { lat: this.currentCoordinate.latitude, lon: this.currentCoordinate.longitude, altitude: position.altitude },
    ];
*/
    this.positionHistory = [
      {
        lat: this.position.x,
        lon: this.position.y,
        altitude: position.altitude,
      },
    ];
  }

  public updateAircraftInfo(newAircraft: Aircraft) {
    this.positionHistory.push({
      lat: this.position.x,
      lon: this.position.y,
      altitude: this.position.altitude,
    }); //　store current locaiton in history with each update
    this.position = newAircraft.position;
    this.vector = newAircraft.vector;
    this.instructedVector = newAircraft.instructedVector;
    this.eta = newAircraft.eta;
    this.riskLevel = newAircraft.riskLevel;
  }

  public updateAircraftLocationInfo(newAircraft: Aircraft) {
    this.positionHistory.push({
      lat: this.position.x,
      lon: this.position.y,
      altitude: this.position.altitude,
    });
    this.position = newAircraft.position;
    this.vector = newAircraft.vector;
    this.eta = newAircraft.eta;
    this.riskLevel = newAircraft.riskLevel;
  }
}
