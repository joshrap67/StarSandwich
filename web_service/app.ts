import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import mongoose, { Mongoose } from 'mongoose';
import { GetGeocodedLocationRequest } from './models/requests/getGeocodedLocationRequest';
import MakeStarSandwichRequest from './models/requests/makeStarSandwichRequest';
import { ErrorResponse } from './models/responses/errorResponse';
import LocationService from './services/locationService';
import StarService from './services/starService';

const dbURL = process.env.StarSandwichDbURL ?? '';
export const geocodeApiKey = process.env.GeocodeApiKey;
let mongooseConnection: Mongoose | null = null;

const acceptedRoutes = ['makeStarSandwich', 'getGeocodedLocation'];

export const lambdaHandler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  const route = event.path.split('/')[1];
  if (!event.body) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: 'Missing body' } satisfies ErrorResponse)
    };
  }

  if (!acceptedRoutes.includes(route)) {
    return {
      statusCode: 404,
      body: JSON.stringify({ message: 'Invalid route' } satisfies ErrorResponse)
    };
  }
  let response = null;
  if (mongooseConnection == null) {
    mongooseConnection = await mongoose.connect(dbURL);
  }

  try {
    if (route === 'makeStarSandwich') {
      const request = JSON.parse(event.body) as MakeStarSandwichRequest;
      response = await StarService.makeStarSandwich(request);
    } else if (route === 'getGeocodedLocation') {
      const request = JSON.parse(event.body) as GetGeocodedLocationRequest;
      response = await LocationService.getCoordinatesFromLocation(request.address);
    }

    return {
      statusCode: 200,
      body: JSON.stringify(response)
    };
  } catch (e) {
    console.error(e);
    let message = 'Error';
    if (e instanceof Error) {
      message = e.message;
    }
    return {
      statusCode: 500,
      body: JSON.stringify({ message: message } satisfies ErrorResponse)
    };
  }
};
