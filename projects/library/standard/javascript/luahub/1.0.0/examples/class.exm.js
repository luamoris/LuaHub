/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   CLASS: Counter

   Maintains an independent counter.

   PUBLIC:

   - Counter
     Creates a counter initialized to zero.

   - increment(): void
     Increments the counter.

   - getValue(): number
     Returns the counter value.

   PRIVATE:

   - #value
     Current counter value.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


class Counter {

   /** Current counter value. */
   #value = 0;


   /**
    * Increments the counter.
    * @returns {void}
    */
   increment() {

      this.#value++;

   }


   /**
    * Returns the current counter value.
    * @returns {number} Counter value.
    */
   getValue() {

      return this.#value;

   }

}


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


export { Counter };
