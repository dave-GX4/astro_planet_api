import O3D from "./entitie/o3d";

export default interface O3DRepository {
    save(o3d: O3D): Promise<O3D>;
    getIdByAstro(idAstro: string): Promise<O3D>;
}