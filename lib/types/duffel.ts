/**
 * Types for Duffel API responses
 */

// Place types
export interface Place {
  type: "airport" | "city";
  time_zone?: string;
  name: string;
  longitude?: number;
  latitude?: number;
  id: string;
  icao_code?: string;
  iata_country_code: string;
  iata_code: string;
  iata_city_code?: string;
  city_name?: string;
  city?: {
    name: string;
    id: string;
    iata_country_code: string;
    iata_code: string;
  };
  airports?: Array<{
    iata_code: string;
    name: string;
    id: string;
  }>;
}

export interface PlacesResponse {
  data: Place[];
  meta?: {
    after?: string;
    before?: string;
    limit?: number;
  };
}

// Flight search types
// Duffel passengers use EITHER type (for adults) OR age (for children/infants)
export type Passenger =
  | {
      type: "adult" | "infant_without_seat";
      age?: never;
      given_name?: string;
      family_name?: string;
    }
  | {
      type?: never;
      age: number;
      given_name?: string;
      family_name?: string;
    };

export interface Slice {
  origin: string;
  destination: string;
  departure_date: string;
  departure_time?: {
    from?: string;
    to?: string;
  };
}

export interface OfferRequestParams {
  slices: Slice[];
  passengers: Passenger[];
  cabin_class?: "economy" | "premium_economy" | "business" | "first";
  return_offers?: boolean;
  max_connections?: number;
}

export interface Segment {
  id: string;
  aircraft?: {
    iata_code: string;
    name: string;
    id: string;
  };
  arriving_at: string;
  departing_at: string;
  destination: Place;
  destination_terminal?: string;
  distance?: string;
  duration: string;
  marketing_carrier: {
    iata_code: string;
    name: string;
    id: string;
    logo_symbol_url?: string;
    logo_lockup_url?: string;
  };
  marketing_carrier_flight_number: string;
  operating_carrier: {
    iata_code: string;
    name: string;
    id: string;
    logo_symbol_url?: string;
    logo_lockup_url?: string;
  };
  operating_carrier_flight_number: string;
  origin: Place;
  origin_terminal?: string;
  passengers: Array<{
    cabin_class: string;
    cabin_class_marketing_name: string;
    passenger_id: string;
    baggages?: Array<{
      type: string;
      quantity: number;
    }>;
  }>;
  stops?: Array<{
    id: string;
    airport: Place;
    arriving_at: string;
    departing_at: string;
    duration: string;
  }>;
}

export interface OfferSlice {
  id: string;
  origin: Place;
  destination: Place;
  duration: string;
  segments: Segment[];
  comparison_key?: string;
  conditions?: {
    change_before_departure?: {
      allowed: boolean;
      penalty_amount?: string;
      penalty_currency?: string;
    };
  };
}

export interface Offer {
  id: string;
  live_mode: boolean;
  created_at: string;
  updated_at: string;
  expires_at: string;
  owner: {
    iata_code?: string;
    name: string;
    id: string;
    logo_symbol_url?: string;
    logo_lockup_url?: string;
  };
  partial: boolean;
  passenger_identity_documents_required: boolean;
  payment_requirements: {
    payment_required_by?: string;
    price_guarantee_expires_at?: string;
    requires_instant_payment: boolean;
  };
  penalties?: Array<{
    type: string;
    amount: string;
    currency: string;
  }>;
  private_fares?: Array<{
    corporate_code: string;
    type: string;
  }>;
  slices: OfferSlice[];
  supported_passenger_identity_document_types: string[];
  tax_amount?: string;
  tax_currency?: string;
  total_amount: string;
  total_currency: string;
  total_emissions_kg?: string;
  base_amount?: string;
  base_currency?: string;
  conditions?: {
    change_before_departure?: {
      allowed: boolean;
      penalty_amount?: string;
      penalty_currency?: string;
    };
    refund_before_departure?: {
      allowed: boolean;
      penalty_amount?: string;
      penalty_currency?: string;
    };
  };
  available_services?: Array<{
    id: string;
    type: string;
    total_amount: string;
    total_currency: string;
  }>;
}

export interface OfferRequest {
  data: {
    id: string;
    live_mode: boolean;
    offers: Offer[];
    passengers: Array<{
      id: string;
      type: string;
      age?: number;
    }>;
    slices: Array<{
      id: string;
      origin: Place;
      destination: Place;
      departure_date: string;
    }>;
    cabin_class?: string;
    created_at: string;
  };
}

// Simplified response for compatibility
export interface FlightOffersResponse {
  data: Offer[];
  meta?: {
    request_id?: string;
    total_count?: number;
    returned_count?: number;
  };
}

export interface LocationSearchResponse {
  data: Place[];
  meta?: {
    after?: string;
    before?: string;
    limit?: number;
  };
}
