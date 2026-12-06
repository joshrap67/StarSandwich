import { GeocodedLocationResponse } from '../models/responses/geocodedLocationResponse';
import LocationRepository from '../repositories/locationRepository';

export default class LocationService {
  static async getCoordinatesFromLocation(location: string): Promise<GeocodedLocationResponse> {
    return await LocationRepository.getCoordinatesFromLocation(location);
  }
}
