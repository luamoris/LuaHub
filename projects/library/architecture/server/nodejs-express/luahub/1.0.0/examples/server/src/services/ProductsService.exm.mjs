/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   SERVICE: ProductsService

   Owns public demo product listing and limits its result to the public representation.

   PUBLIC:

   - ProductSummary — Public product representation.
   - ProductsService — Public product operation contract.
   - createProductsService(repository: ProductsRepository): ProductsService — Composes product operations.
   - ProductsService.getByUser(userId: number): Promise<ProductSummary[]> — Lists public demo products.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


/** @typedef {import("../repositories/ProductsRepository.exm.mjs").ProductsRepository} ProductsRepository */

/**
 * Product fields permitted in the public demo response.
 * @typedef {object} ProductSummary
 * @property {number} id - Public product identifier.
 * @property {string} title - Public display title.
 */

/**
 * Public demo product operations, independent of HTTP transport.
 * @typedef {object} ProductsService
 * @property {(userId: number) => Promise<ProductSummary[]>} getByUser - Lists products for a validated user identifier.
 */


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Composes public fixture listing without owning or closing the supplied source.
 * @param {ProductsRepository} repository - Caller-owned product data source.
 * @returns {ProductsService} Public demo operations; protected real data needs its own authorization contract.
 */
const createProductsService = (repository) => {

   /**
    * Retrieves products and projects only their public fields.
    * @param {number} userId - Validated positive user identifier, not actor identity.
    * @returns {Promise<ProductSummary[]>} Public records, or an empty array.
    * @throws {unknown} The original repository rejection when retrieval fails.
    */
   const getByUser = async (userId) => {

      const products = await repository.findByUser(userId);

      return products.map(({ id, title }) => ({ id, title }));

   };

   return { getByUser };

};


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { createProductsService };
