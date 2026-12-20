/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   REPOSITORY: ProductsRepository

   Provides isolated public synthetic product records and returns detached copies.

   PUBLIC:

   - ProductRecord — Synthetic stored product contract.
   - ProductsRepository — Product lookup interface.
   - createProductsRepository(): ProductsRepository — Creates an isolated data source.
   - ProductsRepository.findByUser(userId: number): Promise<ProductRecord[]> — Finds public demo records.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


/**
 * One public synthetic product record.
 * @typedef {object} ProductRecord
 * @property {number} id - Positive synthetic product identifier.
 * @property {number} userId - Positive synthetic owner identifier, not authentication evidence.
 * @property {string} title - Public display title.
 */

/**
 * Public synthetic product lookup boundary.
 * @typedef {object} ProductsRepository
 * @property {(userId: number) => Promise<ProductRecord[]>} findByUser - Finds detached records for a validated user identifier.
 */


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Creates an independent public fixture source, not a production database.
 * @returns {ProductsRepository} Lookup operations over this instance's synthetic records.
 */
const createProductsRepository = () => {

   const products = [
      { id: 1, userId: 10, title: "Notebook" },
      { id: 2, userId: 20, title: "Pencil" },
      { id: 3, userId: 10, title: "Folder" }
   ];

   /**
    * Finds public records without exposing mutable source objects.
    * @param {number} userId - Validated positive user identifier.
    * @returns {Promise<ProductRecord[]>} Detached matching records, or an empty array.
    */
   const findByUser = async (userId) => {

      return products.filter((product) => product.userId === userId).map((product) => ({ ...product }));

   };

   return { findByUser };

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { createProductsRepository };
