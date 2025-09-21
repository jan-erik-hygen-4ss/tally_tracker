import { Guid } from "./Guid";
import { LightHouseContext } from "./LightHouseContext";

export class LightHouseDisplayContext {
  constructor(
              /** What context the LightHouse is display in. */
              public context: LightHouseContext,
              /** The title of the entity the LightHouse is displayed on */
              public entityTitle: string,
              /** The id of the entity the LightHouse is displayed on */
              public entityId: Guid,
              /** If LightHouse is on an entity with a parent (ex. well, who has field as parent), this will be the fieldTitle */
              public parentTitle: string | undefined = undefined,
              /** If LightHouse is on an entity with a parent (ex. well, who has field as parent), this will be the fieldEntityId */
              public parentEntityId: Guid | undefined = undefined
              ) {  }
}
