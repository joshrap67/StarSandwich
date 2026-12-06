import Star, { IStar } from '../models/documents/star';

export class StarRepository {
  static async findStars(coords: number[]): Promise<IStar[]> {
    const resultList: IStar[] = [];
    try {
      const results = await Star.find({
        rightAscension: {
          $gte: coords[0] - 0.1,
          $lte: coords[0] + 0.1
        },
        declination: { $gte: coords[1] - 1.0, $lte: coords[1] + 1.0 }
      });
      results.map((result) => resultList.push(result.toObject()));
    } catch (e) {
      console.log(e);
    }
    return resultList;
  }
}
