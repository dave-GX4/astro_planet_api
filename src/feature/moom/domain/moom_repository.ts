import Moom from "./entitie/moom"

export default interface MoomRepository{
    getAllByPlanetId(id: string): Promise<Moom[] | null>
    save(moom: Moom): Promise<void>
    getAll(): Promise<Moom[]>
    getOne(id: string): Promise<Moom>
}